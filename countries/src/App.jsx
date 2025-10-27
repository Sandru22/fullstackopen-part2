import { useEffect, useState } from 'react'
import countriesService from './Services/countries'
import weatherService from './Services/weather'
import weather from './Services/weather'

const Filter = (props) => {
  return(
    <div>
      find countries <input value={props.search}
      onChange={props.handleSearchChange}/>
    </div>
  )
}

const Countries = ({countriesToShow,handleShow}) =>{

  if(countriesToShow.length > 10 ){
    return <p>Too many matches, specify another filter</p>
  }else if(countriesToShow.length > 1){
    return (
      <ul>
        {countriesToShow.map(country => (<li key={country.cca3}>{country.name.common} <button onClick={()=>handleShow(country)}>show</button></li>
        ))}
      </ul>
    )
  }else if(countriesToShow.length === 1){
    const country=countriesToShow[0]
    return(
      <CountryDetails country={country}/>
    )
   } else{
      return(<p>No matches!</p>)
    }
  }

  const CountryDetails = ({country}) => {
     const [weather, setWeather] = useState(null)

     useEffect(() => {
    if (country.capital && country.capital[0]) {
      weatherService.getWeather(country.capital[0])
        .then(weatherData => {
          setWeather(weatherData)
        })
        .catch(error => {
          console.log('Error fetching weather:', error)
          setWeather(null)
        })
    }
  }, [country.capital])

    return(<div>
        <h2>{country.name.common}</h2>
        <p>Capital : {country.capital}</p>
        <p>Area: {country.area}</p>
        <h3>Languages</h3>
        <ul>
          {Object.values(country.languages).map(lang => (<li key={lang}>{lang}</li>))}
        </ul>
        <img src={country.flags.png} alt={`Flag of ${country.name.common}`} width="150" />
        {weather && <Weather capital={country.capital[0]} weather={weather} />}
      </div>)
  }


  const Weather =({capital,weather}) => {
    if(!weather) return(
      <div>Loaing weather...</div>
    )

    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

    return (
    <div>
      <h3>Weather in {capital}</h3>
      <p>Temperature: {weather.main.temp} °C</p>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <p>Wind: {weather.wind.speed} m/s</p>
    </div>
  )
  }

function App() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCountry,setSelectedCountry] = useState(null)

  const countriesToShow = search === '' ? [] : countries.filter(country => country.name.common.toLowerCase().includes(search.toLocaleLowerCase()))

  useEffect (() => {
    countriesService.getAll().then((initialCountries) => {setCountries(initialCountries)}) 
  },[])

  const handleSearchChange = (event) =>{
    console.log(event.target.value)
    setSearch(event.target.value)
    setSelectedCountry(null)
  }

  const handleShow = country =>{
    setSelectedCountry(country)
  }

  return (
    <div>
      <Filter search={search} handleSearchChange={handleSearchChange}/>
      {selectedCountry ? (
        <CountryDetails country={selectedCountry} />
      ) : (
        <Countries countriesToShow={countriesToShow} handleShow={handleShow} />
      )}
    </div>

  )
}

export default App
