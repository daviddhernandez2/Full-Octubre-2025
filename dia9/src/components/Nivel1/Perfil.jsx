import PropTypes from 'prop-types';

export default function Perfil({ nombre, edad }) {
  return (
    <div className="card">
      <h3>Perfil</h3>
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Edad:</strong> {edad}</p>
    </div>
  );
}

Perfil.propTypes = {
  nombre: PropTypes.string.isRequired,
  edad: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
};