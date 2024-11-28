
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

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

document.addEventListener('DOMContentLoaded', () => {

    const listingForm = document.getElementById('listingForm');
    const listingTableBody = document.querySelector('#listingTable tbody');
    const cancelButton = document.getElementById('cancelButton');

    cancelButton.addEventListener('click', () => {
        listingForm.reset();
    });

    const listingSearchButton = document.getElementById('listingSearchButton');
    const listingSearchQuery = document.getElementById('listingSearchQuery');

    if (listingSearchButton && listingSearchQuery) {
        listingSearchButton.addEventListener('click', () => {
            const query = listingSearchQuery.value.trim();
            if (query) {
                searchListings(query);
            } else {
                populateListings();
            }
        });

        listingSearchQuery.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                listingSearchButton.click();
            }
        });
    } else {
        console.warn("Elements 'listingSearchButton' or 'listingSearchQuery' not found.");
    }

    listingForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const imageFile = document.getElementById('listingImage').files[0];
        if (!imageFile) {
            alert('Choose a image to upload.');
            return;
        }

        const imageFormData = new FormData();
        imageFormData.append('imageFile', imageFile);

        let imageId;
        try {
            const uploadResponse = await fetch('/api/images/upload', {
                method: 'POST',
                body: imageFormData
            });

            if (!uploadResponse.ok) {
                const errorText = await uploadResponse.text();
                console.error('Image-Upload failed:', errorText);
                alert('Failed to upload image.');
                return;
            }

            imageId = await uploadResponse.json();
            console.log('Image uploaded successfully with id:', imageId);
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Unexpected error uploading image.');
            return;
        }

        const listingData = {
            title: document.getElementById('listingTitle').value,
            subtitle: document.getElementById('listingSubtitle').value,
            description: document.getElementById('listingDescription').value,
            price: parseFloat(document.getElementById('listingPrice').value),
            available: document.getElementById('listingAvailable').value === 'true',
            images: [{ id: imageId }]
        };

        try {
            const listingResponse = await fetch('/api/listings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(listingData)
            });

            if (!listingResponse.ok) {
                const errorText = await listingResponse.text();
                console.error('Create Listing failed:', errorText);
                alert('Create Listing failed.');
                return;
            }

            const newListing = await listingResponse.json();
            console.log('Listing created successfully:', newListing);

            addListingToTable(newListing);
            alert('Listing created successfully!');
            listingForm.reset();
        } catch (error) {
            console.error('Error creating listing:', error);
            alert('Error creating listing.');
        }
    });

    function addListingToTable(listing) {
        const row = document.createElement('tr');

        const imageCell = document.createElement('td');
        const img = document.createElement('img');
        if (listing.images && listing.images.length > 0) {
            const imageId = listing.images[0].id;
            img.src = `/api/images/${imageId}`;
            img.alt = listing.images[0].name;

            img.addEventListener("click", () => {
                openModal(img.src, img.alt);
            });
        } else {
            img.src = 'placeholder.jpg';
            img.alt = 'No image available';
        }
        img.classList.add('listing-image');
        imageCell.appendChild(img);

        const titleCell = document.createElement('td');
        titleCell.textContent = listing.title;

        const subtitleCell = document.createElement('td');
        subtitleCell.textContent = listing.subtitle;

        const descriptionCell = document.createElement('td');
        descriptionCell.textContent = listing.description;

        const priceCell = document.createElement('td');
        priceCell.textContent = `€${listing.price}`;

        const availableCell = document.createElement('td');
        availableCell.textContent = listing.available ? 'Yes' : 'No';

        // Löschen-Button-Zelle
        const deleteCell = document.createElement('td');
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.style.color = 'red';
        deleteButton.addEventListener('click', () => {
            if (confirm(`Do you really want to delete "${listing.title}" ?`)) {
                deleteListing(listing.listingID, row);
            }
        });
        deleteCell.appendChild(deleteButton);


        row.appendChild(imageCell);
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
            method: 'DELETE'
        })
            .then(response => {
                if (response.ok) {
                    tableRow.remove();
                    alert('Listing deleted successfully');
                } else {
                    alert('Error deleting.');
                }
            })
            .catch(error => {
                console.error('Error deleting listing:', error);
                alert('Error deleting listing.');
            });
    }

    function populateListings() {

        listingTableBody.innerHTML = '';
        fetch('/api/listings')
            .then(response => response.json())
            .then(data => {
                data.forEach(listing => addListingToTable(listing));
            })
            .catch(error => console.error('Error Loading Listings:', error));
    }

    async function searchListings(title) {
        try {
            const response = await fetch(`/api/listings/search?title=${encodeURIComponent(title)}`);
            if (!response.ok) {
                throw new Error('Error searching Listings.');
            }
            const data = await response.json();

            listingTableBody.innerHTML = '';

            data.forEach(listing => addListingToTable(listing));
        } catch (error) {
            console.error('Error searching Listing:', error);
            alert('Error searching Listing.');
        }
    }

    populateListings();
});
