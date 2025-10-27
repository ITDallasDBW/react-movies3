import { faGear } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Main from "./Main";

const Loading = ({loading}) => {
  return (
    <>
      {loading ? (
        <div className="spinner">
          <FontAwesomeIcon icon={faGear} />
        </div>
      ) : null}
    </>
  );
};

export default Loading;
