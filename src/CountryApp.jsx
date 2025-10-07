import React, { useEffect } from 'react'
import { useCountryStore } from './store/CountryStore'
const COUNTRIES_URL = 'https://gist.githubusercontent.com/mainendra/0b8ae73421f3e2efa8b1096eec53ae2d/raw/f73d55009a631192e1658d932fe6849a513eaa69/countries.json';
const CountryApp = () => {
    const filter = useCountryStore((state)=>state.filter)
    const setFilter = useCountryStore((state)=>state.setFilter)
    const filteredCountries = useCountryStore((state)=>state.filteredCountries)
    const setCountrries = useCountryStore((state)=>state.setCountrries)
    const updateFilteredCountries = useCountryStore((state)=>state.updateFilteredCountries)

    useEffect(()=>{
       fetch(COUNTRIES_URL).then(resp => resp.json())
            .then(resp => {
                setCountrries(resp.countries);
                updateFilteredCountries();
            });
    }, [setCountrries, updateFilteredCountries]);


  
  return (
    <div>
        <input type="text" value={filter} 
        onChange={(e)=>{
          setFilter(e.target.value)
          updateFilteredCountries()
          }} />
        <div>Filter: {filter}</div>

         <table width="100%">
            <tbody>
                {
                    filteredCountries.map(({ name, code }, index) => (
                        <tr key={index}>
                            <td>{name}</td>
                            <td>{code}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
  )
}

export default CountryApp