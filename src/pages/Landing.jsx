import React from 'react'

import Wrapper from '../assets/wrappers/LandingPage'
import main from '../assets/images/main.svg';
import logo from '../assets/images/logo.svg';
import { Link } from 'react-router-dom';


const Landing = () => {
  return (
    <Wrapper>
      <nav>
        <img src={logo} alt="" />
      </nav>
      <div className="container page">
        <div className="info">
          <h1>job <span>tracking</span>app</h1>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.
             Quae aliquid natus officiis, voluptate minus facilis excepturi dolorum ea! Deleniti 
             similique suscipit modi iure sed ratione sequi delectus, provident dolor rerum!</p>
             <Link to="register " className="btn register-link"> Register</Link>
             <Link to ="login" className='btn'>Login/Demo User</Link>
          
        </div>
           <img src={main} alt="job hunt" className='img main-img'  />
      </div>
      
    </Wrapper>
  )
}
export default Landing
