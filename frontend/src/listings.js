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
export const searchListings = (queryParams) => {
    return new Promise((resolve, reject) => {
        const queryString = new URLSearchParams(queryParams).toString();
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



