const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const filterAvailable = document.getElementById("filterAvailable");

function openModal(src, alt) {
    modal.style.display = "block";
    modalImg.src = src;
    modalImg.alt = alt;
}

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
});

document.addEventListener("DOMContentLoaded", () => {

    const listingForm = document.getElementById("listingForm");
    const listingTableBody = document.querySelector("#listingTable tbody");
    const cancelButton = document.getElementById("cancelButton");

    cancelButton.addEventListener("click", () => {
        listingForm.reset();
    });

    const listingSearchButton = document.getElementById("listingSearchButton");
    const listingSearchQuery = document.getElementById("listingSearchQuery");

    if (listingSearchButton && listingSearchQuery && minPriceInput && maxPriceInput && filterAvailable) {

        listingSearchButton.addEventListener("click", () => {
            const query = listingSearchQuery.value.trim();
            const minPrice = minPriceInput.value;
            const maxPrice = maxPriceInput.value;
            const available = filterAvailable.value;

            if (minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice)) {
                alert("Minimal price cannot be greater than maximal price.");
                return;
            }

            if (query || minPrice || maxPrice || available !== "") {
                searchListings(query, minPrice, maxPrice, available);
            } else {
                populateListings();
            }
        });

        listingSearchQuery.addEventListener("keyup", (event) => {
            if (event.key === "Enter") {
                listingSearchButton.click();
            }
        });

        minPriceInput.addEventListener("keyup", (event) => {
            if (event.key === "Enter") {
                listingSearchButton.click();
            }
        });

        maxPriceInput.addEventListener("keyup", (event) => {
            if (event.key === "Enter") {
                listingSearchButton.click();
            }
        });

        filterAvailable.addEventListener("change", () => {
            listingSearchButton.click();
        });

    } else {
        console.warn("Elements \"listingSearchButton\", \"listingSearchQuery\", \"minPrice\", \"maxPrice\" or \"filterAvailable\" not found.");
    }

    listingForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const mediaFile = document.getElementById("listingImage").files[0];
        if (!mediaFile) {
            alert("Please choose a file to upload.");
            return;
        }

        const fileExtension = mediaFile.name.split(".").pop().toLowerCase();
        let mediaType;
        if (["jpg", "jpeg", "png", "gif", "bmp", "svg", "webp"].includes(fileExtension)) {
            mediaType = "IMAGE";
        } else if (["mp4", "avi", "mov", "wmv", "flv", "mkv", "webm"].includes(fileExtension)) {
            mediaType = "VIDEO";
        } else {
            alert("Unsupported file type. Please upload an image or video file.");
            return;
        }

        const mediaFormData = new FormData();
        mediaFormData.append("mediaFile", mediaFile);
        mediaFormData.append("mediaType", mediaType); // Medientyp wird automatisch hinzugefügt

        let mediaId;
        try {
            const uploadResponse = await fetch("/api/media/upload", {
                method: "POST",
                body: mediaFormData,
            });

            if (!uploadResponse.ok) {
                const errorText = await uploadResponse.text();
                console.error("Media upload failed:", errorText);
                alert("Failed to upload media.");
                return;
            }

            mediaId = await uploadResponse.json();
            console.log("Media uploaded successfully with id:", mediaId);
        } catch (error) {
            console.error("Error uploading media:", error);
            alert("Unexpected error uploading media.");
            return;
        }

        const listingData = {
            title: document.getElementById("listingTitle").value,
            subtitle: document.getElementById("listingSubtitle").value,
            description: document.getElementById("listingDescription").value,
            price: parseFloat(document.getElementById("listingPrice").value),
            available: document.getElementById("listingAvailable").value === "true",
            media: [{ id: mediaId }],
        };

        try {
            const listingResponse = await fetch("/api/listings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(listingData),
            });

            if (!listingResponse.ok) {
                const errorText = await listingResponse.text();
                console.error("Create Listing failed:", errorText);
                alert("Create Listing failed.");
                return;
            }

            const newListing = await listingResponse.json();
            console.log("Listing created successfully:", newListing);

            alert("Listing created successfully!");
            listingForm.reset();
        } catch (error) {
            console.error("Error creating listing:", error);
            alert("Error creating listing.");
        }
    });

    function addListingToTable(listing) {
        const row = document.createElement("tr");

        // Media Zelle
        const mediaCell = document.createElement("td");
        const img = document.createElement("img");
        if (listing.media && listing.media.length > 0) {
            const mediaId = listing.media[0].id;
            img.src = `/api/media/${mediaId}`;
            img.alt = listing.media[0].name;

            img.addEventListener("click", () => {
                openModal(img.src, img.alt);
            });
        } else {
            img.src = "placeholder.jpg";
            img.alt = "No media available";
        }
        img.classList.add("listing-image");
        mediaCell.appendChild(img);

        const titleCell = document.createElement("td");
        titleCell.textContent = listing.title;

        const subtitleCell = document.createElement("td");
        subtitleCell.textContent = listing.subtitle;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = listing.description;

        const priceCell = document.createElement("td");
        priceCell.textContent = `€${listing.price.toFixed(2)}`;

        const availableCell = document.createElement("td");
        if (listing.available) {
            availableCell.textContent = "Yes";
        } else {
            availableCell.textContent = "No";
        }

        const deleteCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.color = "red";
        deleteButton.style.cursor = "pointer";

        if (!listing.listingID) {
            console.error("Listing ID is undefined:", listing);
        }

        deleteButton.addEventListener("click", () => {
            if (confirm(`Do you really want to delete "${listing.title}" ?`)) {
                deleteListing(listing.listingID, row);
            }
        });
        deleteCell.appendChild(deleteButton);

        row.appendChild(mediaCell);
        row.appendChild(titleCell);
        row.appendChild(subtitleCell);
        row.appendChild(descriptionCell);
        row.appendChild(priceCell);
        row.appendChild(availableCell);
        row.appendChild(deleteCell);

        listingTableBody.appendChild(row);
    }

    function deleteListing(listingId, tableRow) {
        fetch(`/api/listings/${listingId}`, {
            method: "DELETE"
        })
            .then(response => {
                if (response.ok) {
                    tableRow.remove();
                    alert("Listing deleted successfully");
                } else {
                    alert("Error deleting.");
                }
            })
            .catch(error => {
                console.error("Error deleting listing:", error);
                alert("Error deleting listing.");
            });
    }

    function populateListings() {
        listingTableBody.innerHTML = "";
        fetch("/api/listings")
            .then(response => response.json())
            .then(data => {
                data.forEach(listing => addListingToTable(listing));
            })
            .catch(error => console.error("Error Loading Listings:", error));
    }

    async function searchListings(title, minPrice, maxPrice, available) {
        try {

            let queryParams = new URLSearchParams();
            if (title) queryParams.append("title", title);
            if (minPrice) queryParams.append("minPrice", minPrice);
            if (maxPrice) queryParams.append("maxPrice", maxPrice);
            if (available !== "") queryParams.append("available", available);

            const response = await fetch(`/api/listings/search?${queryParams.toString()}`);
            if (!response.ok) {
                throw new Error("Error searching Listings.");
            }
            const data = await response.json();

            listingTableBody.innerHTML = "";

            data.forEach(listing => addListingToTable(listing));
        } catch (error) {
            console.error("Error searching Listing:", error);
            alert("Error searching Listing.");
        }
    }

});
