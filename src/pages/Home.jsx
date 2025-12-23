import React from "react";
import "../styles/Home.css";
import Nav from "../Nav/Nav";
import {  FaPlay } from "react-icons/fa";
import bg from '../assets/1bg.jpg'
import Aim from "./Aim";
import Task from "./Task";
import Client from "./Client";
import Work from "./Work";
import Subscription from "./Subscription";
import Blog from "./Blog";
import Inbox from "./Inbox";
import Symbol from "./Symbol";

const Home = () => {
  return (
    <div>

   <div className="hero" style={{ backgroundImage: `url(${bg})` }}>
      <Nav />
      <div className="text">
      <h1 className="h">
        Helping business through technology 
      </h1>
      <p style={{color:'lightgray'}}>High-performing software solutions
        that drive your business forward. Accelerate
       <br/> your software development
        roadmap through custom engineering solutions </p>
        <div className="btn-container">
      <button className="btn">Get Started</button>
     <div className="play-wrapper">
            <div className="play-button">
              <FaPlay className="play-icon" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <Aim/>
    <Task/>
    <Client/>
    <Work/>
    <Subscription/>
    <Blog/>
    <Symbol/>
    <Inbox/>
    </div>
  );
};

export default Home;
