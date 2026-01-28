import '../css/main.css'
import './mode.js';
import request from "./request.js";
import { createAboutCountry } from "./updateUI.js";


const querySting = window.location.search;
const urlParams = new URLSearchParams(querySting);
const country = urlParams.get('country')

const countryAPI = `https://restcountries.com/v3.1${country}`;

request(countryAPI)
  .then((data) => createAboutCountry(data[0]))
  .catch((err) => alert(err.message));