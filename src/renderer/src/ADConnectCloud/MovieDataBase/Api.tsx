import axios from 'axios';

export const GetApi = async (EndPoint: string) => {
    const url = `https://api.themoviedb.org/3/${EndPoint}`;
    console.log("URL for Data API:", url);

    const options = {
        method: 'GET',
        url,
        headers: {
            accept: 'application/json',
            Authorization:
                'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyM2I0OTI3ZWJlNGI5YzhjZTM4MzdlNmZiMGQ3OTkxNSIsIm5iZiI6MTczNzY0OTI5Mi43NDUsInN1YiI6IjY3OTI2YzhjNDJmNDU5ZDg0MzkyMDNmZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.b1p4rNl5YDM4xbee8rvSTGNZ6dMjurN2iWjBD133qAk',
        },
    };

    try {
        const response = await axios.request(options);
        return response.data; // Return the data from the API
    } catch (error) {
        console.error("Error fetching data from API:", error);
        throw error; // Rethrow the error for the caller to handle
    }
};
