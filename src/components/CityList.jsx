import CityItem from "./CityItem";
import styles from "./CityList.module.css";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import Message from "./Message";
import { useCities } from "../context/CitiesContext";

function CityList() {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Spinner />;

  if (!cities.length)
    return (
      <Message message="Add your first city by clicking on a city on the map" />
    );

  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem city={city} key={city.id} />
      ))}
    </ul>
  );
}

CityList.propTypes = {
  isLoading: PropTypes.bool.isRequired, // isLoading must be a boolean and is required
  message: PropTypes.string.isRequired,
  cities: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired, // Unique identifier
      cityName: PropTypes.string.isRequired, // Name of the city
      country: PropTypes.string.isRequired, // Country name
      emoji: PropTypes.string.isRequired, // Emoji flag
      date: PropTypes.string.isRequired, // ISO date string
      notes: PropTypes.string, // Optional notes field
      position: PropTypes.shape({
        lat: PropTypes.number.isRequired, // Latitude
        lng: PropTypes.number.isRequired, // Longitude
      }).isRequired, // position is required with lat and lng
    })
  ).isRequired, // cities is a required array of objects
};

export default CityList;
