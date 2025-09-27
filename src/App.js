// App.js
import React from "react";
import DogCard from "./DogCard";
import julie from "./images/julie.jpeg";
import innocent from "./images/innocent.jpeg";
import Pugb from "./images/Pugb.jpeg";
import Saint from "./images/Saint.jpeg";
import "./App.css";

const dogs = [
  { img: julie, title: "Julie’s Rabbit Ears" },
  { img: innocent, title: "The Innocent Look" },
  { img: Pugb, title: "Big Eyed Buggy" },
  { img: Saint, title: "The Saint Doggo" },
  { img: Pugb, title: "Big Eyed Buggy" },
  { img: innocent, title: "The Innocent Look" },
  { img: Saint, title: "The Saint Doggo" },
  { img: julie, title: "Julie’s Rabbit Ears" },
];

function App() {
  return (
    <div className="app-container">
      {dogs.map((dog, index) => (
        <DogCard key={index} img={dog.img} title={dog.title} />
      ))}
    </div>
  );
}

export default App;
