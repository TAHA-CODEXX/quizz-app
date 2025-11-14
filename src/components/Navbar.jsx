import React from "react"
import { Link } from "react-router-dom"
export default function navbar() {
    return (
 <div className="navBar">
            <div className="logo">
                <h2>TechEdu...</h2>
            </div>
            <div className="navList">
                <li><Link to='/' className="li">Acceuil</Link></li>
                <li><Link to='/quiz' className="li">Quiz</Link></li>
                <li><Link to='/result' className="li">Result</Link></li>
            </div>
        </div>
)       
}

