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
const cityBackgrounds = {
    "manchester": "manchester.jpg",

};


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
        const timezoneOffset = data.timezone;

        function updateClock() {
            const now = new Date();

            // 2. Calculate the "Local UTC" time
            // We add the local system offset to get a clean UTC base
            const localOffset = now.getTimezoneOffset() * 60000;
            const utcMillis = now.getTime() + localOffset;

            // 3. Add the target city's timezone offset
            const cityTime = new Date(utcMillis + (timezoneOffset * 1000));

            // 4. Extract hours, minutes, seconds
            const h = cityTime.getHours();
            const m = cityTime.getMinutes();
            const s = cityTime.getSeconds();

            // 5. Update HTML with leading zeros (e.g., "09" instead of "9")
            hours.innerHTML = h < 10 ? "0" + h : h;
            minit.innerHTML = m < 10 ? "0" + m : m;
            sce.innerHTML = s < 10 ? "0" + s : s;
        }

        // 6. Start the clock
        setInterval(updateClock, 1000);
        updateClock();
    }
    catch (e) {
        console.log(e)
    }


}
