import React, { useState } from "react";

function SelectSort({ dataToSort, onSort }) {
  console.log(dataToSort);

  const handleSortChange = (e) => {
    const sortMethod = e.target.value;
    let sorted = [...dataToSort];

    switch (sortMethod) {
      case "A_Z":
        sorted.sort((a, b) => a.Title.localeCompare(b.Title));
        console.log(sorted);
        break;
      case "Z_A":
        sorted.sort((b, a) => a.Title.localeCompare(b.Title));
        console.log(sorted);
        break;
      case "H_L":
        sorted.sort((b, a) => a.Year.localeCompare(b.Year));
        console.log(sorted);
        break;
      case "L_H":
        sorted.sort((a, b) => a.Year.localeCompare(b.Year));
        console.log(sorted);
        break;
      default:
        sorted = dataToSort;
        console.log(sorted);
    }
    onSort(sorted);
  };

  return (
    <div>
      <label htmlFor="sort-select">Sort results by:</label>
      <select id="sort-select" onChange={() => handleSortChange}>
        <option value="">Sort by...</option>
        <option value="A_Z">Alpha A</option>
        <option value="Z_A">Rev Alpha Z</option>
        <option value="H_L">Most recent first</option>
        <option value="L_H">Oldest first</option>
      </select>
    </div>
  );
}

export default SelectSort;
