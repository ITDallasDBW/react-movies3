import React, { useState } from "react";
import { faGear, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Feature from "../pages/Feature";

//API CREDS
const BASE_URL = `https://www.omdbapi.com/`;
const API_KEY = "c393ced6";

const Main = () => {
  let navigate = useNavigate();
  const [inputValue, setInputValue] = useState(" ");
  const [resData, setResData] = useState([]);
  const [loading, setLoading] = useState(false);

  //onTyping
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
    console.log(inputValue);
  };
  //get input value, send (click or passed arg) to getData
  const handleSubmit = () => {
    console.log("Submitted value:", inputValue);
    getData(inputValue);
    //Perform actions with the input value
  };

  async function getData(inputValue) {
    setLoading(true);
    const { data } = await axios.get(
      `${BASE_URL}?s=${inputValue}&apikey=${API_KEY}`
    );
    setResData(data.Search);
    console.log(data.Search);
    setLoading(false);
  }


  return (
    <div>
      <section className="search">
        <div className="search__wrapper">
          <input
            type="text"
            className="search__input"
            id="idBox"
            placeholder="What movie are you looking for?"
            onChange={handleInputChange}
            onKeyDown={(event) => event.key === "Enter" && handleSubmit()}
            autoFocus
          />
          <div className="search__icon" id="idBtn" onClick={handleSubmit}>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
        </div>
      </section>

      <section id="main">
        <div className="container">
          {loading ? (
            <div className="spinner">
              <FontAwesomeIcon icon={faGear} />
            </div>
          ) : null}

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
        </div>
      </section>
    </div>
  );
};

export default Main;
