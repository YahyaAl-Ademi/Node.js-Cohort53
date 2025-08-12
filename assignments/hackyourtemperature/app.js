import express from "express";
import API_KEY from "./sources/keys.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({message: "hello from backend to frontend!"});
});

app.post("/weather",async (req, res) => {
  
  if (!req.body) {
    return res.status(400).json({
      success: false,
      weatherText: "City is not found!",
    });
  }
  const { cityName } = req.body;
  if (!cityName || typeof cityName !== "string" || /^\d+$/.test(cityName))  {
    return res.status(400).json({
      success: false,
      weatherText: "City is not found!",
    });
  }
  try {
    const apiKey = API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
      return res.status(404).json({
        success: false,
        weatherText: "City is not found!",
      });
    }
    const data = await response.json();
    res.status(200).json({
      name: data.name,
      temperature: (data.main.temp - 273.15).toFixed(2) + " °C",
    });
  } catch (error) {
    res.status(500).json({
      msg: `Something went wrong, please try again`,
    });
  }
});



export default app