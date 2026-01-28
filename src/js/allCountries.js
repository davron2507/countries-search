import request from "./request.js";

const regions = ["europe", "asia", "africa", "americas", "oceania"];

const fetchAllCountries = async () => {
  try {
    const promises = regions.map((region) => {
      const url = `https://restcountries.com/v3.1/region/${region}`;
      return request(url);
    });
    // console.log(promises);
    const results = await Promise.all(promises);
    const allCountries = results.flat();
    return allCountries;
  } catch (error) {
    
    throw error;
  }
};
export default fetchAllCountries;