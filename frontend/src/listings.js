const API_URL = '/api/listings';

//All
export const getAllListings = () => {
    return new Promise((resolve, reject) => {
        fetch(API_URL)
            .then(response => {
                if (!response.ok) {
                    reject(new Error(`Error fetching all listings: ${response.statusText}`));
                } else {
                    return response.json();
                }
            })
            .then(data => resolve(data))
            .catch(error => {
                console.error(error);
                reject(error);
            });
    });
};

//Search 
export const searchListings = (queryParams, userId) => {
    return new Promise((resolve, reject) => {
        const filteredParams = Object.fromEntries(
            Object.entries(queryParams).filter(([key, value]) => value !== "")
        );
        const queryString = new URLSearchParams(filteredParams).toString();
        fetch(`${API_URL}/search?${queryString}`)
            .then(response => {
                if (!response.ok) {
                    reject(new Error(`Error searching the listings: ${response.statusText}`));
                } else {
                    return response.json();
                }
            })
            .then(data => resolve(data))
            .catch(error => {
                console.error(error);
                reject(error);
            });
    });
};



