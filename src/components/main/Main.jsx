import React from "react";
import "./main.css";
import { assets } from "../../../assets/assets";
const Main = () => {
  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        <div className="greet">
          <p>
            <span>hello,Dibbya</span>
          </p>
          <p>How can I Help You Today?</p>
        </div>
        <div className="cards">
          <div className="card">
            <p>suggest me some places to issit this wineter</p>
            <img src={assets.compass_icon} alt="" />
          </div>
          <div className="card">
            <p>suggest me some pfood to eat today</p>
            <img src={assets.bulb_icon} alt="" />
          </div>
          <div className="card">
            <p>suggest me some good earing job</p>
            <img src={assets.message_icon} alt="" />
          </div>
          <div className="card">
            <p>suggest me some clothes</p>
            <img src={assets.code_icon} alt="" />
          </div>
        </div>
        <div className="main-bottom">
          <div className="search-box">
            <input type="text" placeholder="enter your question here ask?" />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              <img src={assets.send_icon} alt="" />
            </div>
          </div>
          <p className="bottom-info">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint minus
            maiores, delectus nam facere autem quaerat et ad, in rem sapiente
            assumenda saepe asperiores a, alias ex consequuntur! Unde, dolorum?
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
