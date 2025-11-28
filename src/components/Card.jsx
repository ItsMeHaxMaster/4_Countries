import "./Card.css";

const Card = ({
  name,
  capital,
  region,
  population,
  flags,
  borders,
  currency,
}) => {
  return (
    <div className="card">
      <div>
        <img src={flags.svg} alt={`Flag of ${name.common}`} />
        <h2>{name.common}</h2>
      </div>
      <p>Capital: {capital ? capital.join(", ") : "N/A"}</p>
      <p>Region: {region}</p>
      <p>Population: {population.toLocaleString()}</p>
      <p>Borders: {borders ? borders.join(", ") : "N/A"}</p>
      <p>
        Currency:{" "}
        {currency
          ? Object.values(currency)
              .map((curr) => `${curr.name} (${curr.symbol})`)
              .join(", ")
          : "N/A"}
      </p>
    </div>
  );
};

export default Card;
