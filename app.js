
/*  here  I tried get and this is the way could find to work and 
i could use here let or const but doesnt matter */

var apiKey = "6498cca2617d214c78df11180084ce69";
var apiUrl = "https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=" + apiKey;


function fetchWeatherCallback(callback) { /*  here i use function to fetch weather  data suing callback  */
  fetch(apiUrl)
    .then(function(res){ return res.json(); }) /*  this return to json */
    .then(function(data){ callback(null, data); }) /*  here call the callback with data */
    .catch(function(err){ callback(err, null); }); /*  error handling  */
}


function fetchWeatherPromise() {
  return fetch(apiUrl).then(function(res){ return res.json(); });/* Return a promise that fetches the 
  API and converts it to JSON */
}


async function fetchWeatherAsync() { /* i use  try and catch and async function and  await that waits for the fetch to complete */
  try {
    var res = await fetch(apiUrl);
    var data = await res.json();
    return data;
  } catch(err) {
    console.error(err);
  }
}


function processWeatherData(data) {
  
  var descriptions = data.weather.map(function(w){ return w.description; });

  
  var cloudy = data.weather.filter(function(w){ 
    return w.description.toLowerCase().includes("cloud"); 
  });

  
  var totalChars = data.weather.reduce(function(acc, w){
    return acc + w.description.length;
  }, 0);

  return {
    descriptions: descriptions,
    cloudy: cloudy,
    totalChars: totalChars
  };
}



document.getElementById("fetchWeather").addEventListener("click", function() {
  var weatherDiv = document.getElementById("weather");
  weatherDiv.innerHTML = "<p>Loading weather...</p>";

  
  fetchWeatherCallback(function(err, data){
    if(err) weatherDiv.innerText = "Error fetching weather!";
    else {
      var fp = processWeatherData(data);
      weatherDiv.innerHTML = `
        <div class="weather-card">
          <h3>Callback Weather</h3>
          <p>All Descriptions: ${fp.descriptions.join(", ")}</p>
          <p>Cloudy Items: ${fp.cloudy.map(c=>c.description).join(", ") || "None"}</p>
          <p>Total Characters in Descriptions: ${fp.totalChars}</p>
          <p>Temperature: ${data.main.temp} K</p>
        </div>
      `;
    }
  });

  
  fetchWeatherPromise().then(function(data){
    var fp = processWeatherData(data);
    console.log("Promise Weather Descriptions:", fp.descriptions);
  });

  
  (async function(){
    var data = await fetchWeatherAsync();
    var fp = processWeatherData(data);
    console.log("Async/Await Cloudy Items:", fp.cloudy);
  })();
});
