import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaUser, FaTools, FaBlog, FaEnvelope} from 'react-icons/fa'
export default function NavBar() {
  return (
    <div>
      <nav style={{display:'flex', alignItems: 'center',justifyContent:'space-between',padding:'0% 4%', height:'10vh',
        margin:'50px',background:'lightblue'}}>
        <Link to="/"><FaHome/>Home</Link>
        <Link to="/about"><FaUser/>About</Link>
        <Link to="/Services"><FaTools/>Services</Link>
        <Link to="/blog"><FaBlog/>Blog</Link>
        <Link to="/contact"><FaEnvelope/>Contact</Link>
      </nav>
 
    </div>
  )
}
