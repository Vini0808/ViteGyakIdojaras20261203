import 'bootstrap/dist/css/bootstrap.css'
import './style.css'

const json = "/forecast.json"
async function forecastJson(){
  const response = await fetch(json)
  const forecast1 = await response.json()

  forecast1.forEach(displayForecast)
}

function displayForecast(forecast){
  const forecastTeperatureRow = document.getElementById("temperatureRow")
  const forecastWindRow = document.getElementById("windRow")
  const forecastWeatherTypeRow = document.getElementById("emojiRow")

  const forecastday = document.createElement("div")
  forecastday.className = "col"
  forecastday.innerHTML = `Hőmérséklet: ${forecast.temperature}°C`

  const forecastWind = document.createElement("div")
  forecastWind.className = "col"
  forecastWind.innerHTML = `Szél erőssége: ${forecast.wind} km/h`

  const forecastWeather = document.createElement("div")
  forecastWeather.className = "col"
  if(forecast.weather === "cloudy"){
    forecastWeather.innerHTML = "☁️"
  } else if (forecast.weather === "sunny"){
    forecastWeather.innerHTML = "☀️"
  }else if (forecast.weather === "rainy"){
    forecastWeather.innerHTML = "🌧️"
  }
  
  forecastTeperatureRow.appendChild(forecastday)
  forecastWindRow.appendChild(forecastWind)
  forecastWeatherTypeRow.appendChild(forecastWeather)
}

forecastJson()