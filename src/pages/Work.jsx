import React from "react";
import b from "../assets/3bg.jpg";
import "../styles/Work.css";
const Work = () => {
   const divStyle = {
    backgroundImage: `url(${b})`,
    height: "80vh",
    width:'80vw',
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <div className="work-contain">
      <div  style={divStyle} className="w-bg">
        <div className="word-w">
      <h1 className="work-head">
        A workplace focused on experience and enabling teams to work together
        better
      </h1>
      <p className="work-p">
        How we work is changing, and businesses must find new and better ways to
        communicate, collaborate, and automate to support employees in a world
        transitioning to hybrid work.
      </p>
      
      <div className="w-btn-container">
      <button className="w-btn">Get Started</button>
      </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
