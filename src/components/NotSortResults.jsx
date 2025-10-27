import React, { useState } from "react";
import Main from "./Main";
import ShowResults from "./ShowResults";

const SortResults = ({ resData }) => {
  console.log(resData);

  const [sortedMovies, setSortedMovies] = useState(resData);
  const [sortBy, setSortBy] = useState("Z_A");

  const handleSort = (event) => {
    const newSort = event.target.value;
    setSortBy(newSort);

    let sorting = [...resData];

    switch (newSort) {
      case "A_Z":
        sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
        break;
      case "Z_A":
        sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
        break;
      case "L_H":
        sortedMovies.sort((a, b) => a.Year - b.Year);
        break;
      case "H_L":
        sortedMovies.sort((a, b) => b.Year - a.Year);
        break;
      default:
        break;
    }
    setSortedMovies(sorting);
    console.log(sortedMovies);
    <ShowResults resData = {sortedMovies} />
  };

  return (
    <>
    <label htmlFor="sort-select">Sort By:</label>
    <select id="sort-select" value={sortBy} onChange={handleSort}>
      <option value="A_Z">Alpha A</option>
      <option value="Z_A">Alpha Z</option>
      <option value="L_H">Oldest First</option>
      <option value="H_L">Newest First</option>
    </select>
    </>

  )
};

export default SortResults;
