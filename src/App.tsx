import { useTheme } from "next-themes";
import "./App.css";
import { Button } from "./components/button";
import {
  Moon,
  Sun,
  Cloud,
  Wind,
  Droplet,
  Thermometer,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  HelpCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "./components/card";
import { Label } from "./components/label";
import { Input } from "./components/input";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  WeatherResponse,
  FormData,
  WeatherErrorResponse,
} from "./types/weather-interface";

const App = () => {
  const { theme, setTheme } = useTheme();
  const { register, handleSubmit } = useForm<FormData>();
  const [city, setCity] = useState<string>(() => {
    const local = localStorage.getItem("city/weather-app");
    return local ? local : "new york";
  });
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [apiError, setApiError] = useState<WeatherErrorResponse | null>(null);

  const upperCaseFirstLetter = (text: string) => {
    const teksAsli = text;
    const hurufPertama = teksAsli.charAt(0);
    const sisanya = teksAsli.slice(1);
    return hurufPertama.toUpperCase() + sisanya;
  };

  const fetchWeatherData = async (cityName: string) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${
          import.meta.env.VITE_API_KEY
        }&units=metric`
      );
      setWeatherData(res.data as WeatherResponse);
      setApiError(null);
      localStorage.setItem("city/weather-app", city);
      //eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err.response?.data) {
        setApiError(err.response.data as WeatherErrorResponse);
      } else {
        setApiError({ cod: "500", message: "Something went wrong" });
        setWeatherData(null);
      }
    }
  };

  useEffect(() => {
    fetchWeatherData(city);
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city]);

  useEffect(() => {
    console.log(weatherData);
  }, [weatherData]);

  const onSubmit = (data: FormData) => {
    setCity(data.city);
  };

  return (
    <main>
      <Button
        size={"icon"}
        className="fixed top-4 right-4"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "light" ? <Moon /> : <Sun />}
      </Button>
      <section className="w-full min-h-screen grid place-items-center px-3 sm:px-0">
        <Card className="max-w-sm w-full">
          <CardHeader>
            <form className="grid gap-2" onSubmit={handleSubmit(onSubmit)}>
              <Label htmlFor="city" className="w-fit">
                Search city
              </Label>
              <Input
                placeholder={city}
                id="city"
                {...register("city", { required: true })}
              />
              <p className="text-sm text-red-400">
                {apiError?.message
                  ? upperCaseFirstLetter(apiError.message)
                  : ""}
              </p>
            </form>
          </CardHeader>
          <CardContent className="flex flex-col gap-7">
            <div className="flex w-full justify-between">
              <div className="flex flex-col">
                <p>
                  {weatherData?.name}, {weatherData?.sys.country}
                </p>
                <p className="text-3xl font-bold">
                  {Math.round(weatherData?.main.temp as number)}
                  <span className="font-normal ml-1 text-xl">°C</span>
                </p>
              </div>
              <div className="flex flex-col items-end">
                {weatherData?.weather[0].main === "Clear" ? (
                  <Sun />
                ) : weatherData?.weather[0].main === "Clouds" ? (
                  <Cloud />
                ) : weatherData?.weather[0].main === "Rain" ? (
                  <CloudRain />
                ) : weatherData?.weather[0].main === "Snow" ? (
                  <CloudSnow />
                ) : weatherData?.weather[0].main === "Thunderstorm" ? (
                  <CloudLightning />
                ) : weatherData?.weather[0].main === "Drizzle" ? (
                  <CloudDrizzle />
                ) : weatherData?.weather[0].main === "Mist" ||
                  weatherData?.weather[0].main === "Fog" ||
                  weatherData?.weather[0].main === "Haze" ? (
                  <CloudFog />
                ) : (
                  <HelpCircle />
                )}
                <p className="font-medium">{weatherData?.weather[0].main}</p>
                <blockquote className="italic text-sm">
                  {weatherData?.weather[0].description}
                </blockquote>
              </div>
            </div>
            <div className="w-full flex justify-between gap-2">
              <div className="flex flex-col text-sm w-fit items-center">
                <div className="w-full grid place-items-center mb-1">
                  <Wind />
                </div>
                <p className="font-medium">Wind speed</p>

                <p>{weatherData?.wind.speed} km/h</p>
              </div>
              <div className="flex flex-col text-sm w-fit items-center">
                <div className="w-full grid place-items-center mb-1">
                  <Droplet />
                </div>
                <p className="font-medium">Humidity</p>

                <p>{weatherData?.main.humidity}%</p>
              </div>
              <div className="flex flex-col text-sm w-fit items-center">
                <div className="w-full grid place-items-center mb-1">
                  <Thermometer />
                </div>
                <p className="font-medium">Feels like</p>
                <p>{weatherData?.main.feels_like} °C</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
};

export default App;
