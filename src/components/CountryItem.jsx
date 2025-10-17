import styles from "./CountryItem.module.css";
import PropTypes from "prop-types";

function CountryItem({ country }) {
  return (
    <li className={styles.countryItem}>
      <span>{country.emoji}</span>
      <span>{country.country}</span>
    </li>
  );
}

CountryItem.propTypes = {
  country: PropTypes.shape({
    country: PropTypes.string.isRequired, // City name
    emoji: PropTypes.string.isRequired, // Emoji flag
    date: PropTypes.string.isRequired, // ISO date string
  }).isRequired, // city prop is required
};

export default CountryItem;
