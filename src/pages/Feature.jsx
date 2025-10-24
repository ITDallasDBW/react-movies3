import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Main from "../components/Main";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";

//API CREDS
const BASE_URL = `https://www.omdbapi.com/`;
const API_KEY = "c393ced6";

const Feature = () => {
  // console.log(resMovie || "No resMovie for you");
  let navigate = useNavigate();
  const { id } = useParams([]);
  const [movieData, setMovieData] = useState([]);
  const [inbound, setInbound] = useState(id);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getMovie();
  }, []);
  console.log(id);

  async function getMovie() {
    setLoading(true);
    const { data } = await axios.get(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
    setMovieData(data);
    setLoading(false);
  }
  return (
    <div>
      <Header />
      {loading ? (
        <div className="spinner">
          <FontAwesomeIcon icon={faGear} />
        </div>
      ) : null}
      <section id="feature">
        <p>Blake {id}</p>
        <button onClick={() => navigate("/")}>← Back</button>

        <div className="feature__wrapper">
          <figure className="feature__poster--fig">
            <img
              src={movieData.Poster}
              alt=""
              className="feature__poster--img"
            />
          </figure>
          <div className="feature__details">
            <div className="feature__details title">{movieData.Title}</div>
            <div className="feature__details year">
              Released {movieData.Year}
            </div>
            <div className="feature__details mpaa">Rated {movieData.Rated}</div>
            <div className="feature__details runtime">{movieData.Runtime}</div>
            <div className="feature__details genre">
              Genre/s: {movieData.Genre}
            </div>
            <div className="feature__details director">
              Directed by {movieData.Director}
            </div>
            <div className="feature__details actors">
              Starring {movieData.Actors}
            </div>
            <div className="feature__details plot">{movieData.Plot}</div>
            <div className="feature__details title">{movieData.Title}</div>
            <div className="feature__details title">{movieData.Title}</div>
            <div className="feature__details title">{movieData.Title}</div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Feature;
//https://www.omdbapi.com/?i=tt0083658&apikey=c393ced6
