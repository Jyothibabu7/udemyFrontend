import React from 'react'
import { Link, useRouteError } from 'react-router-dom'
import Wrapper from '../assets/wrappers/ErrorPage'
import img from '../assets/images/not-found.svg';



const Error = () => {
  const error= useRouteError();
  console.log(error)
  if(error.status===404){
    return <Wrapper>
      <div>
        <img src={img} alt="not found" />
        <h2>Oh page not found </h2>
        <p>we cant seem to find the page we are looking for</p>
        <Link to="/dashboard">back home</Link>
      </div>
    </Wrapper>

  }
  return (
  <Wrapper>
    <h2>something went wrong</h2>
     <h1>Error page </h1>
     
  </Wrapper>
  )
}

export default Error
