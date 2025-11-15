import React from 'react';

const MovieCard = ({ movie }) => {
  return (
    <div style={cardStyle}>
      <img src={movie.posterURL} alt={movie.title} style={imageStyle} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p><strong>Rating:</strong> {movie.rating} ⭐</p>
    </div>
  );
};

const cardStyle = {
  border: "1px solid #ccc",
  padding: 10,
  margin: 10,
  width: 250,
  borderRadius: 8,
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  backgroundColor: "#fff",
  textAlign: "center"
};

const imageStyle = {
  width: '100%',
  height: '350px',
  objectFit: 'cover',
  borderRadius: 4
};

export default MovieCard;
