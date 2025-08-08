const express = require("express")
const hbs = require("hbs")
const path = require("path")
const methods = require("./methods")


const port = process.env.PORT || 3000
const app = express()



const partialsPath = path.join(__dirname, "../partial")
hbs.registerPartials(partialsPath)
app.set("view engine", "hbs")
app.use(express.static(path.join(__dirname, "../views")));


app.get("/", (req, res)=>{
    res.render("index",{
        title: "Main"
    })
})

app.get("/service", (req, res)=>{
    res.render("service",{
        title: "service"
    })
})

app.get("/weather", (req, res)=>{
    if(!req.query.address){
        return res.send({
            error: 'you must send an country'
        })
    }
    methods.getCountryinfo(req.query.address,(geoError, geoResponse)=>{
        if(geoError){
            return res.send({
                error: geoError
            })
        }
        methods.getWeatherInfo(geoResponse[0].lat, geoResponse[0].lon,(weatherError, weatherResponse)=>{
            if(weatherError){
                return res.send({
                    error: weatherError
                })
            }
            res.send({
                name: weatherResponse.location.name,
                temp_c: weatherResponse.current.temp_c,
                condition_text: weatherResponse.current.condition.text,
                icon: weatherResponse.current.condition.icon,
                address: req.query.address
            })
        })
    })
})


app.listen(port)