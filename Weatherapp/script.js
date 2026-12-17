const API_KEY="b5d0d82ede63613ed1a3efe3d09b6013";
async function Getweather() {
    const city=document.getElementById("city").value.trim();
    const location=await getgeolocation(city);

    const API_URL=`https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}`;
    try{
        const res =await fetch(API_URL);
        const data= await res.json();

        document.getElementById('temp').innerText=`${data.main.temp-273.14}°C`;
        document.getElementById('weathericon').src=`https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`;
    }catch(e){
        console.log(e.message);
    }
    
}

async function getgeolocation(city) {
    const API_URL=`http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;
    try{
        const res = await fetch(API_URL);
        const data = await res.json();

        const lat=data[0].lat;
        const lon=data[0].lon;

        return{lat,lon};

    }catch(e){
        console.log(e.message);

    }
    
}