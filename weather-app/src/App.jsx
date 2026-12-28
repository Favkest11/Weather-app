import { useState,useEffect} from 'react'
import Search from './components/Search'
import LeftPart from './components/LeftPart'
import Hourly from './components/Hourly'
import { fetchWeather, WeatherError } from './utils/fetchWeather'
import logo from './images/logo.svg'
import search from './images/icon-search.svg'
import background from './images/bg-today-large.svg'
import units from './images/icon-units.svg'
import dropdown from './images/icon-dropdown.svg'
import './App.css'

function App() {
  const [isVisible,setIsVisible]=useState(false);
    /* A new object starts a new request, even for the same city (used by "Try again") */
    const [request,setRequest]=useState({city:"Poznan"});
    const [city,setCity]=useState("");
    const [error,setError]=useState("");
    const [typingCity,setTypingCity]=useState("");
    const [weather,setWeather]=useState(null);
    const[iscelsius,setIscelsius]=useState(true);
    const[iskmperhour,setIskmperhour]=useState(true);
    const[ismm,setIsmm]=useState(true);
 
/* Get api*/
  useEffect(()=>{
    /* If the user searches again before the answer comes, the old answer is ignored */
    let ignore=false;
    fetchWeather(request.city)
      .then((result)=>{
        if(ignore)return;
        setCity(result.city);
        setWeather(result.weather);
        setError("");
      })
      .catch((err)=>{
        if(ignore)return;
        setError(err instanceof WeatherError ? err.message : "Something went wrong. Please try again.");
      });
    return ()=>{ignore=true};
  },[request])
  /* Function*/
    const toggleUnitsDropdown = () => {
    setIsVisible(prev => !prev);
  };
    const loadCity = (name) => {
    setError("");
    setRequest({city:name});
  };
    const searchCity = () => {
    const name = typingCity.trim();
    if (name) loadCity(name);
  };
  return(
    
    <div className='app-wrapper'>
    
      
      <div id="top-part">
        {/* Top left image-logo */}
     <img  id="weather-logo"src={logo}></img>
     {/* Top right button "Units" */}
     <button id='btn-units'
     onClick={toggleUnitsDropdown}
     >
      <img id="img-units"src={units}></img>
      Units
      <img id ="dropdown-img"src={dropdown}></img>
     </button>
     <div id="units-dropdown" style={{ display: isVisible ? "flex" : "none"}}>
      <p>Temperature</p>
      <button className='btn-units-dropdown' onClick={()=> setIscelsius(true)}>Celsius</button>
      <button className='btn-units-dropdown'onClick={()=> setIscelsius(false)}>Fahrenheit</button>
      <p>Wind Speed</p>
      <button className='btn-units-dropdown' onClick={()=> setIskmperhour(true)}>km/h</button>
      <button className='btn-units-dropdown'onClick={()=> setIskmperhour(false)}>mph</button>
       <p>Precipitation</p>
      <button className='btn-units-dropdown' onClick={()=> setIsmm(true)}>Millimeters</button>
      <button className='btn-units-dropdown'onClick={()=> setIsmm(false)}>Inches</button>
        
     </div>
     </div>
      {/* Search field */}
      <h1>How's the sky looking today?</h1>
      <Search
      typingCity={typingCity}
  setTypingCity={setTypingCity}
  onSearch={searchCity}
  searchIcon={search}
      />
      {error && (
        <div id="error-box" role="alert">
          <p>{error}</p>
          <button id="btn-retry" onClick={()=>loadCity(request.city)}>Try again</button>
        </div>
      )}
      {!weather && !error && <p id="loading" role="status">Loading weather...</p>}
      {weather && (
      <div id="main-container">
        {/* Today card + daily + conditions */}
    <LeftPart
    city={city}
    weather={weather}
    iscelsius={iscelsius}
    iskmperhour={iskmperhour}
    ismm={ismm}
    background={background}
    />
    <div id="right-part">
      {/* Hourly */}
    <Hourly
      weather={weather}
      iscelsius={iscelsius}
      />
    </div>
    </div>
      )}
</div>
  )
}
export default App