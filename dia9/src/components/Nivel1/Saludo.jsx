import PropTypes from 'prop-types';

export default function Saludo({ nombre }) {
  return <h1>Hola, {nombre}!</h1>;
}

Saludo.propTypes = {
  nombre: PropTypes.string.isRequired,
};