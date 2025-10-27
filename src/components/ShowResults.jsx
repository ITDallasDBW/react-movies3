import React from "react";
import { useNavigate } from "react-router-dom";

let navigate = useNavigate;

function ShowResults({ dataToDisplay }) {

  return 
  <>
  console.log(dataToShow);
    {dataToDisplay.map((movie) => (
        <div key = {movie.imdbID}>
            <h3>{movie.Title}</h3>
        </div>
    ))}
  </>;
};

export default ShowResults;
