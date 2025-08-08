const form = document.querySelector(".form-con")
const errorF = document.querySelector(".error")
const locationF = document.querySelector(".location")
const temp = document.querySelector(".temp")
const addresName = document.querySelector(".name")
const conditionCon = document.querySelector(".condition")
const condition = document.querySelector(".condition-text")
const loading = document.querySelector(".loading")
console.log("hello")
form.addEventListener("submit", (e) => {
    e.preventDefault()
    weatherInfo()
    form.reset()
})


const weatherInfo = async () => {
    try {
        const iconImg = document.querySelector(".icon-img")
        errorF.textContent = ""
        locationF.textContent = ""
        addresName.textContent = ""
        iconImg?.remove()
        condition.textContent = ""
        temp.textContent = ""
        loading.textContent = "loading..."
        const address = document.querySelector("#address").value
        const res = await fetch("http://localhost:3000/weather?address=" + address)
        const data = await res.json()

        console.log(data)

        if (data.error) {
            errorF.textContent = `Error: ${data.error}`
            loading.textContent = ""
        }
        else {
            const img = document.createElement("img")
            img.className ="icon-img"
            img.src = data.icon
            conditionCon.appendChild(img)
            errorF.textContent = ""
            loading.textContent = ""
            locationF.textContent = `Address: ${data.address}`
            addresName.textContent = `Name: ${data.name}`
            
            condition.textContent = ` ${data.condition_text}`
            temp.textContent = `Temp: ${data.temp_c}c`
        }
    }
    catch (error) {
        console.log(error)
    }
}