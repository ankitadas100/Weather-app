const Time = 0;
const tem = document.getElementById("tem")
const humidity = document.getElementById("hum")
const wind = document.getElementById("speed")
const cloudy = document.getElementById("clo")
const weather = document.getElementById("clam")
const city = document.getElementById("place")
const img = document.getElementById("image")
const cityName = document.getElementById("cityName");
const hours = document.getElementById("hrs");
const minit = document.getElementById("min");
const sce = document.getElementById("sce");
const mainDiv = document.querySelector(".maindiv");
const monthEl = document.getElementById("month");
const yearEl = document.getElementById("year");
const cityBackgrounds = {
    "manchester": "manchester.jpg",

};

let clockInterval; // Global variable to keep track of the interval
let currentOffset = 0;
function updateClock() {
    const now = new Date();

    // 1. Get exact UTC time in milliseconds
    const localTime = now.getTime();
    const localOffset = now.getTimezoneOffset() * 60000;
    const utcTime = localTime + localOffset;

    // 2. Add the Target City's offset (in milliseconds)
    const cityTime = new Date(utcTime + (currentOffset * 1000));

    // 3. Extract time
    const h = cityTime.getHours();
    const m = cityTime.getMinutes();
    const s = cityTime.getSeconds();

    // 4. Update UI
    hours.innerHTML = h < 10 ? "0" + h : h;
    minit.innerHTML = m < 10 ? "0" + m : m;
    sce.innerHTML = s < 10 ? "0" + s : s;

    // Update Month and Year
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthEl.innerHTML = months[cityTime.getMonth()];
    yearEl.innerHTML = cityTime.getFullYear();
}


async function apicall(c_name) {
    const city = c_name
    const api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=55aff83dad75b9a07cf7c5aeb45467e8`
    try {
        const response = await fetch(api)
        const data = await response.json()


        console.log(data);
        tem.innerHTML = Math.floor(data.main.temp) + "°";
        hum.innerHTML = Math.floor(data.main.humidity) + "%";
        speed.innerHTML = Math.floor(data.wind.speed) + "km/h";
        clo.innerHTML = Math.floor(data.clouds.all) + "%";
        clam.innerHTML = (data.weather[0].main);

        place.innerHTML = data.name;

        data.name
        if (data.weather[0].main == "Haze") {
            image.style.backgroundImage = "url('haze.webp')";
        }
        else if (data.weather[0].main == "Rain") {
            image.style.backgroundImage = "url('rainy.jpg')";
        }
        else if (data.weather[0].main == "Clouds") {
            image.style.backgroundImage = "url('cloudy.webp')";
        }
        else if (data.weather[0].main == "sunny") {
            image.style.backgroundImage = "url('sunny.jpg')";
        }
        else if (data.weather[0].main == "Smoke") {
            image.style.backgroundImage = "url('haze.webp')";
        }

        else if (data.weather[0].main == "Clear") {
            image.style.backgroundImage = "url('clear.jpg')";
        }
        else {
            image.style.backgroundImage = "url('image.jpg')";
        }
        cityTimezone = data.timezone;





        // 1. Get the timezone offset in seconds from your API data
        // 1. Update the global offset for this city
        currentOffset = data.timezone;

        // 2. Clear previous interval if one exists to prevent stacking!
        if (clockInterval) {
            clearInterval(clockInterval);
        }

        // 3. Start a fresh interval
        clockInterval = setInterval(updateClock, 1000);

        // 4. Call it once immediately so the user doesn't wait 1 second to see the time change
        updateClock();
    }
    catch (e) {
        console.log(e)
    }


}