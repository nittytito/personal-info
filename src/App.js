import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  let name = "Nitty";
  let age = 24;
  let isStudent = true;
  let favourite_hobbies = ["Reading","Coding","Listen Music"];

  let hobbieList = [];
  for(let i=0; i<favourite_hobbies.length; i++) {
    hobbieList.push(<li key={i}>{favourite_hobbies[i]}</li>);
  }

  const headingColor = "lightblue";

  function showMsg() {
    const msg = document.getElementById("enthusiasm-message");
    msg.innerText = "Hello from React! I love my hobbies!";
  }

  return (
    <div className="container">
      <h1 className="text-center" style={{ backgroundColor: headingColor }}>
        Personal Information
      </h1>

      <div className="card mb-4">
        <div className="card-body">
          <p>Name : {name}</p>
          <p>Age : {age}</p>
          <p>Student : {isStudent.toString()}</p>
        </div>
      </div>

      <div className="mb-3">
        <h4>My Hobbies (for loop)</h4>
        <ul>{hobbieList}</ul>
      </div>

      <div className="mb-3">
        <h4>My Hobbies (map)</h4>
        <ul>
          {favourite_hobbies.map((hobby, index)=>(
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>

      <button className="btn btn-primary mb-2" onClick={showMsg}>
        Show Enthusiasm
      </button>

      <p id="enthusiasm-message">Click the button to see my enthusiasm!.</p>
    </div>
  )
}

export default App;
