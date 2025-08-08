const axios = require("axios")

const getCountryinfo = async (country, callback) => {
    const url = `http://geocode.maps.co/search?q=${country}&api_key=68760ec17c2a6540292103zmq37b948`;
    let TheResponse = '';
    let TheError = undefined;

    await axios.get(url)
    .then((response)=> TheResponse = response.data)
    .catch((error)=> TheError = error)

    if (TheError) {
        if(TheError.status === 401){
            callback("wrong geocoding API KEY\n", TheResponse);
        } else {
            callback("cann't access the geocoding website right now, check the link and try again\n", TheResponse);
        }
        
    } else if (TheResponse.length == 0) {
        callback("unknown country name\n", TheResponse);
    } else {
        callback(TheError, TheResponse);
    }
}


const getWeatherInfo = async (lat, lon, callback)=>{
    let weatherResponse = [];
    let weatherError = undefined;
    const url = `https://api.weatherapi.com/v1/current.json?key=63311ff7a49547c3977180138250707&q=${lat},${lon}`
    
    await axios.get(url)
    .then((response)=> weatherResponse = response.data)
    .catch((error)=> weatherError = error)

    
    if(weatherError){
        if(weatherError.status === 401){
            callback("wrong weather API KEY\n", undefined);
        } else {
            callback("check The weather link and try again", undefined)
        }
    } else if (weatherResponse.error){
        callback(weatherResponse.error.message, undefined)
    } else {
        callback(undefined, weatherResponse)
    }
}

module.exports = {
    getCountryinfo,
    getWeatherInfo
}