const api = `https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,languages,currencies`;
const countriesFlags = document.querySelector('.countries__flags');
const searchInput = document.querySelector('.search[type="search"]');
const selectRegion = document.querySelector('select');

let countries = []; 

fetch(api)
.then(res => res.json())
.then((data) => {
    countries = data;
    showCountry(countries);
});

function showCountry(data) {
    countriesFlags.innerHTML = "";

    data.map((item) => {
        const { flags, region, name, capital, population } = item;

        countriesFlags.innerHTML += `
        <div class="every__container">
            <img src="${flags.svg}" width="140" alt="">
            <p><span>Name:</span> ${name.common}</p>
            <p><span>Region:</span> ${region}</p>
            <p><span>Capital:</span> ${capital ? capital[0] : "No capital"}</p>
            <p><span>Population:</span> ${population}</p>
        </div>
        `;
    });
}

searchInput.addEventListener("input", function () {
    let searchValue = searchInput.value.toLowerCase();
    let result = [];

    for (let i = 0; i < countries.length; i++) {
        if (countries[i].name.common.toLowerCase().includes(searchValue)) {
            result.push(countries[i]);
        }
    }

    showCountry(result);
});

selectRegion.addEventListener("change", function () {
    let selected = selectRegion.value;
    let result = [];

    if (selected === "All Regions") {
        showCountry(countries);
        return;
    }

    for (let i = 0; i < countries.length; i++) {
        if (countries[i].region === selected) {
            result.push(countries[i]);
        }
    }

    showCountry(result);
});