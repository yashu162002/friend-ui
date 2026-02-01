import React, { useState } from "react";
import "./FriendRequest.css";

const FriendRequest = () => {
  const [accepted, setAccepted] = useState(false);
  const [noStyle, setNoStyle] = useState({});

  const moveNoButton = () => {
    const x = Math.random() * 250 - 125;
    const y = Math.random() * 120 - 60;

    setNoStyle({
      transform: `translate(${x}px, ${y}px)`,
    });
  };

  return (
    <div className="friend-wrapper">
      <div className="card">
        {!accepted ? (
          <>
            <h1 className="question">
              Vishal, will you be my Enemy? 🥺
            </h1>

            <div className="buttons">
              <button
                className="btn yes"
                onClick={() => setAccepted(true)}
              >
                YES ❤️
              </button>

              <button
                className="btn no"
                style={noStyle}
                onMouseEnter={moveNoButton}
              >
                NO ❌
              </button>
            </div>
          </>
        ) : (
          <div className="result-box">
            <img
              src="/1.jpeg"
              alt="Celebration"
              className="result-image"
            />
            <h1 className="result">
              Yahh!! Bosudike 😄🔥
            </h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendRequest;
