import React from "react";
import Main from "./Main";
import { useNavigate } from "react-router-dom";
import SortResults from "./SortResults";

let navigate = useNavigate;

const ShowResults = ({resData}) => {
  return (
    <>
      <div className="row">
        <div className="results">
          {resData.map((movie) => (
            <div
              className="movie"
              key={movie.imdbID}
              onClick={() => {
                navigate(movie.imdbID);
              }}
            >
              <figure className="poster__wrapper">
                <img src={movie.Poster} alt="" className="poster" />
              </figure>
              <div className="movie__description">
                <div className="movie__title">{movie.Title}</div>
                <div className="movie__year">Released {movie.Year}</div>
                <div className="movie__imdb">IMDB: {movie.imdbID}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ShowResults;
