import PropTypes from 'prop-types';

export default function Avatar({ url, alt, size }) {
  return (
    <img
      className="avatar"
      src={url}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
    />
  );
}

Avatar.propTypes = {
  url: PropTypes.string.isRequired,
  alt: PropTypes.string,
  size: PropTypes.number,
};

Avatar.defaultProps = {
  alt: 'Avatar de usuario',
  size: 72,
};
