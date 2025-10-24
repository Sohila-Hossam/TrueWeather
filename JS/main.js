const country = document.getElementById("country");
const searchInput = document.getElementById("search-input");
let row1 = document.getElementById("row1");
let row2 = document.getElementById("row2");

async function toDay(params="cairo") {
    let data = await fetch(`http://api.weatherapi.com/v1/current.json?key=9e1212ce22a94f6a94e61234251310&q=${params}&aqi=no`);
    let result = await data.json();
    row1.innerHTML =`<h2 class="today mb-2">Today</h2>
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title d-flex justify-content-between">
                            <span>${getDayOfWeek(result.location.localtime)}</span>
                            <span>${result.location.localtime}</span>
                            </h5>
                            <h6 class="card-subtitle mb-2 text-body-secondary">${result.location.name} & ${result.location.region}</h6>
                            <p>${result.current.condition.text}  <img src=https:${result.current.condition.icon} alt="im"></p>
                            <p class="card-text">${result.current.temp_c}<sup>o</sup>C</p>
                        </div>
                    </div>` 
    console.log(result);
    
}

async function Daily(params = "cairo") {
    let data = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=9e1212ce22a94f6a94e61234251310&q=${params}&days=2&aqi=no&alerts=no`);
    let result = await data.json();
    // console.log(result)
    let box = '';
    box += `<div class="col-lg-6">
                    <h2 class="today mb-3">Tomorrow</h2>
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${getDayOfWeek(result.forecast.forecastday[1].date)}</h5>
                            <h6 class="card-title">${result.forecast.forecastday[1].date}</h6>
                            <p class="card-text">${result.location.name} & ${result.location.region}</p>
                            <p>${result.forecast.forecastday[1].day.condition.text}</p>
                            <p><img src=https:${result.forecast.forecastday[1].day.condition.icon} alt="im"></p>
                            <p class="card-text">${result.forecast.forecastday[1].day.avgtemp_c}<sup>o</sup>C</p>
                        </div>
                    </div>
                </div>`
    console.log(result.forecast.forecastday[1].day.condition.icon);
    let date = new Date(result.forecast.forecastday[0].date);
    date.setDate(date.getDate() - 1);
    let previousDay = date.toISOString().split('T')[0];
    console.log(previousDay);
    
    let data2 = await fetch(`http://api.weatherapi.com/v1/history.json?key=9e1212ce22a94f6a94e61234251310&q=${params}&dt=${previousDay}`);
    let result2 = await data2.json();
    // console.log(result2)
    let box2 =`<div class="col-lg-6">
                <h2 class="today mb-3">Yesterday</h2>
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${getDayOfWeek(result2.forecast.forecastday[0].date)}</h5>
                        <h6 class="card-title">${result2.forecast.forecastday[0].date}</h6>
                        <p class="card-text">${result2.location.name} & ${result2.location.region}</p>
                        <p>${result2.forecast.forecastday[0].day.condition.text}</p>
                        <p><img src=https:${result2.forecast.forecastday[0].day.condition.icon} alt="im"></p>
                        <p class="card-text">${result2.forecast.forecastday[0].day.avgtemp_c}<sup>o</sup>C</p>
                    </div>
                </div>
            </div>`
    row2.innerHTML = box2;
    row2.innerHTML += box;
}

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);


    
async function All() {
    await toDay();
    await Daily();
}
All()

function mainSearch() {
    async function searchCountry(params = "cairo") {
        let data = await fetch(`http://api.weatherapi.com/v1/search.json?key=9e1212ce22a94f6a94e61234251310&q=${params}`);
        let result = await data.json();
        // console.log(result);
        let box = '';
        for (let i = 0; i < result.length; i++) {
            // console.log(result[i])
            box += `<option value="${result[i].name},${result[i].region},${result[i].country}"></option>`
        }
        country.innerHTML = box;
    }
    
    async function All() {
        await searchCountry(searchInput.value);
        await toDay(searchInput.value);
        await Daily(searchInput.value);
    }
    All()
}

function getDayOfWeek(dateString) {
    const date = new Date(dateString);
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[date.getDay()];
}

