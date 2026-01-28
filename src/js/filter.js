const searchFormEl = document.querySelector(".search");

searchFormEl.search.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase();
  const cardsItem = document.querySelectorAll(".cards-item");
  const cardsTitles = document.querySelectorAll(".cards__title");
  cardsTitles.forEach((title, index) => {
    const cardTitle = title.textContent.toLowerCase();
    if (cardTitle.includes(searchValue)) {
      cardsItem[index].style.display = "block";
    } else {
      cardsItem[index].style.display = "none";
    }
  });
});

const selectEl = document.querySelectorAll(".search__select-list li");
const selectSpan = document.querySelector(".search__select span");

import request from "./request.js";
import { createContries } from "./updateUI.js";
import fetchAllCountries from "./allCountries.js";

selectEl.forEach((select) => {
  select.addEventListener("click", (e) => {
    selectSpan.textContent = e.target.textContent;
    let filterAPI;
    if (e.target.textContent === "All") {
      fetchAllCountries()
        .then((data) => createContries(data))
        .catch((err) => alert(err.message))
    } else {
        filterAPI = `https://restcountries.com/v3.1/region/${e.target.textContent.toLowerCase()}`;
        request(filterAPI)
            .then((data) => createContries(data))
            .catch((err) => alert(err.message));
        }
  });
});
