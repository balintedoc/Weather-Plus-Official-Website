const API_KEY = "086e8f9c85cc2efc4462b4e20b5b7f71";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const card = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const description = document.getElementById("description");
const icon = document.getElementById("icon");

const background = document.getElementById("background");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather();
});

async function getWeather() {
  const city = encodeURIComponent(cityInput.value.trim());
  if (!city) return;

  card.classList.add("hidden");
  errorMsg.classList.add("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!res.ok) throw new Error();

    const data = await res.json();

    cityName.textContent = data.name;
    temp.textContent = Math.round(data.main.temp);
    description.textContent = data.weather[0].description;
    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    setWeatherBackground(data.weather[0].main.toLowerCase());

    card.classList.remove("hidden");
  } catch {
    errorMsg.classList.remove("hidden");
  }
}

function setWeatherBackground(type) {
  const classes = ["clear", "clouds", "rain", "snow", "thunderstorm"];

  background.classList.add("fade");

  requestAnimationFrame(() => {
    background.classList.remove(...classes);

    if (type.includes("clear")) background.classList.add("clear");
    else if (type.includes("cloud")) background.classList.add("clouds");
    else if (type.includes("rain")) background.classList.add("rain");
    else if (type.includes("snow")) background.classList.add("snow");
    else if (type.includes("thunder")) background.classList.add("thunderstorm");
    else background.classList.add("clear");

    requestAnimationFrame(() => {
      background.classList.remove("fade");
    });
  });
}





