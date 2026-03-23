import React from 'react'
import { Link } from 'react-router-dom'
import Wrapper from '../assets/wrappers/RegisterAndLoginPage'
import { FormRow, Logo } from '../components'

const Login = () => {
  return (
  <Wrapper>
    <form className='form'>
      <Logo/>
      <h4>login</h4> 
      <FormRow type="email" name='email' defaultValue="john@gamil.com"/> 
      <FormRow type="password" name="password" defaultValue="scret123"/>
   
      <button type='submit' className='btn btn-block'>submit</button>
      <button type='button' className='btn btn-block'>explore the app</button>
      <p>Not a number yet? <Link to='/register' className='member-btn-block'>Register</Link></p>



    </form>
    
   
  </Wrapper>
  )
}

export default Login
