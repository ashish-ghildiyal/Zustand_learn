import {create} from "zustand";


export const useCountryStore = create((set) => ({
     filter: '',
    countries: [],
    filteredCountries: [],
    setFilter: filter => {
        set(() => ({
            filter: filter
        }));
    },
    setCountrries: countries => {
        set(() => ({
            countries : countries
        }));
    },
     updateFilteredCountries: debounce(() => {
        set(state => ({
            filteredCountries: state.countries.filter(country => country.name.toLowerCase().includes(state.filter.toLowerCase()))
        }));
    },500)

}));


export function debounce(callback, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}
