const api = { endpoint: "https://api.openweathermap.org/data/2.5/", key: "755c98f3c9a0a14a54f8e0d7481c0731" }

const input = document.querySelector('#guess');
input.addEventListener('keypress', enter);

function enter(e) {
    if (e.keyCode === 13) {
        getInfo(input.value)
    }
}

async function getInfo(data) {
    const res = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appID=${api.key}`);
    const result = await res.json();
    console.log(result);
    displayResult(result);
}

function displayResult(result) {
    const city = document.querySelector('#city');
    city.textContent = `${result.name}, ${result.sys.country}`;

    getOurDate();

    const temp = document.querySelector('#temperature');
    temp.innerHTML = `${Math.round(result.main.temp)}<span>°</span>`

    const feelsLike = document.querySelector('#feelsLike');
    feelsLike.innerHTML = 'Feels Like: ' + `${Math.round(result.main.feels_like)}<span>°</span>`

    const conditions = document.querySelector('#conditions');
    conditions.textContent = `${result.weather[0].main}`

    const variation = document.querySelector('#variation');
    variation.innerHTML = 'Min:' + `${Math.round(result.main.temp_min)}<span>°</span>` + " "+ 'Max:' + `${Math.round(result.main.temp_max)}<span>°</span>`
}

function getOurDate() {
    const myDate = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const day = days[myDate.getDay()];
    const todayDate = myDate.getDate();
    const month = months[myDate.getMonth()];
    const year = myDate.getFullYear();

    const showDate = document.querySelector('#date');
    showDate.textContent = `${day},` + " "+ `${todayDate}` + " "+ `${month}` + " "+ `${year}`;
}

getInfo("Madrid, ES");