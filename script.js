const apikey = "4717e3bd5da736d2dab8513b34680cc7"
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    var data = await response.json();
    console.log(data)


    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "°c"
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%"
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h"

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "Icons/clouds.svg";
    }
    else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "Icons/sun.svg";
    }
    else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "Icons/rain.svg";
    }
    else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "Icons/drizzle.svg";
    }
    else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "Icons/mist.svg";
    }
    document.querySelector(".weather").style.display = "block";

}

searchBtn.addEventListener("click", () => {
    checkweather(searchBox.value);

})

