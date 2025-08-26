document.addEventListener('DOMContentLoaded',() => {
    let inp = document.getElementsByTagName("input")[0]
    let btn = document.getElementsByTagName("button")[0]
    let winfo = document.getElementById("weather-info")
    let city = document.getElementById("cityName")
    let temp = document.getElementById("temperature")
    let desc = document.getElementById("description")
    let ermsg = document.getElementById("er")

    const Api = "927905d666dc4cabf9d6cf1fe24ae9e7"

    btn.addEventListener("click",async ()=>{
        const c = inp.value.trim()
        if(city =='')
            return

        //server may throw some error
        //server is always in some other continent
        try{
            const wdata = await fetchWeatherData(c)
            displayWeatherData(wdata)
        }
        catch(error){
            showError()
        }
    })
    async function fetchWeatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api}`
        const response = await fetch(url)
        console.log(typeof response)
        console.log(response)

        if(!response.ok){
            showError()
            console.error("city not found")
            return
        }
        let data = await response.json()
        console.log(data);
        return data        
    }

    function displayWeatherData(wd){
        const name = wd.name
        const main = wd.main
        const weather = wd.weather              //we can also use const {name,main,weather} = wd
        city.textContent = name
        temp.textContent = `Temperature : ${main.temp}`
        desc.textContent = `Description : ${weather[0].description}`
        winfo.classList.remove("hidden")
        ermsg.classList.add("hidden")
    }

    function showError(){
        winfo.classList.add("hidden")
        ermsg.classList.remove("hidden")
    }
})