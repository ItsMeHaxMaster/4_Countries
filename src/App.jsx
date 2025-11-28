import axios from "axios";
import { useState, useEffect } from "react";
import Card from "./components/Card";

function App() {
  const backendUrl = "https://restcountries.com/v3.1/alpha/hu";
  const [country, setCountry] = useState([]);

  useEffect(() => {
    async function fetchCountry() {
      try {
        const results = await axios.get(backendUrl);
        setCountry(results.data);
      } catch (error) {
        console.error("Error fetching country:", error);
      }
    }
    fetchCountry();
  }, [backendUrl]);
  return (
    <>
      <h1>Country</h1>
      {country.map((country, index) => (
        <Card
          key={index}
          name={country.name}
          capital={country.capital}
          region={country.region}
          population={country.population}
          flags={country.flags}
          borders={country.borders}
          currency={country.currencies}
        />
      ))}
    </>
  );
}

export default App;
