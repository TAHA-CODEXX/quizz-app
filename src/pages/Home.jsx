import React from "react";
import { Link } from "react-router-dom"; 
function Accueil() {
  return (
    <div className="Accueil">
      <h1>
        Welcome To <span>“TechEdu”</span> Quiz App
      </h1>
      <p>
        Test your knowledge in HTML, CSS, JavaScript, and more! Challenge
        yourself, discover your level, and improve your web development skills.
        Are you ready to take the test and become a better developer?
      </p>
      <button>
        <Link to="/quiz" className="li">Let's play</Link>
      </button>

      <h1 className="ourpartners">
        <span>Our Partners</span>
      </h1>
      <div className="nopartenariat">
        <img src="images/logo.png" alt="Partner 1" />
        <img src="images/logo2.png" alt="Partner 2" />
        <img src="images/logo3.png" alt="Partner 3" />
        <img src="images/logo4.png" alt="Partner 4" />
      </div>
    </div>
  );
}

export default Accueil;
