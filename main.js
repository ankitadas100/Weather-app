const tem = document.getElementById("tem")
const cityName = document.getElementById("cityName");
const datebox=document.getElementById("datebox")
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
        tem.innerHTML = Math.floor(data.main.temp) + "°";
        const weatherStatus = data.weather[0].main;
        console.log("Current Weather API says:", weatherStatus);
        if (weatherStatus == "Clear") {
            console.log("Sunny");
        } else {
            console.log(weatherStatus);
        }
     const now = new Date();
        const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
        const cityTimeInMillis = utcTime + (data.timezone * 1000);
        const cityDate = new Date(cityTimeInMillis);
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const monthName = months[cityDate.getMonth()];
        const year = cityDate.getFullYear();
        let hours = cityDate.getHours();
        let minutes = cityDate.getMinutes();

        // Add leading zero to minutes if needed (e.g., 9 becomes 09)
        if (minutes < 10) minutes = "0" + minutes;
        if (hours < 10) hours = "0" + hours;

        // Update the HTML
        if(dateBox) {
            dateBox.innerHTML = `${monthName} ${year} | ${hours}:${minutes}`;
        }
    console.log(data.main.temp)
    console.log(data.main)
    tem.innerHTML = Math.floor(data.main.temp) + "°";

    if (cityName) {
        cityName.innerHTML = data.name;
    }
    
    const lowerCity = city.toLowerCase();

        if (cityBackgrounds[lowerCity]) {

            mainDiv.style.backgroundImage = `url('${cityBackgrounds[lowerCity]}')`;
        } else {

            mainDiv.style.backgroundImage = `url('image.jpg')`;
        }
    }
    catch (error) {
        console.error("Error:", error);
    }
  
        if (weatherImages[weatherStatus]) {
            
            mainDiv.style.backgroundImage = `url('${weatherImages[weatherStatus]}')`;
        } else {
        
            mainDiv.style.backgroundImage = `url('clear.jpg')`;
        }  

}
apicall('kolkata');
