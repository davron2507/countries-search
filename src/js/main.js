import "../css/main.css";
import request from "./request.js";
import { createContries } from "./updateUI.js";
import './filter.js'
import fetchAllCountries from "./allCountries.js";
import './mode.js';



console.log(fetchAllCountries())
fetchAllCountries()
  .then((data) => createContries(data))
  .catch((err) => alert(err.message));

// const API = "https://restcountries.com/v3.1/all";
// console.log("Fetching data from:");

// request(API)
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.error("Error fetching data:", err);
//   });
