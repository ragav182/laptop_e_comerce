import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";


async function Login() {
  const navigate = useNavigate();
   const[logindata,setLogindata]=useState({
    username:"",
    password:""
  });
  const location=useLocation();
  const registerdata=location.state;

  const handleSubmit = (e) => {
    e.preventDefault();
    const registerdata = location.state || {};
    console.log("login page",logindata)
    if (logindata.username === registerdata.name && logindata.password === registerdata.password){
      console.log("if success",logindata)
      navigate("/dashboard",{state:logindata});
    } else {
      console.log("Credentialerrror")
  }}
  try{
    const response = await API.post("/api/user/login",logindata)
    if (response.data.success === true){
      alert("Login successful")
      navigate("/dashboard",{state:response.data,data})
    }
  }catch(error){
    console.log(error.response.data)
  }

  function handlechange(e){setLogindata({
    ...logindata,
    [e.target.name]:e.target.value
  })}

  return ( 
     <>
    
    <form onSubmit={handleSubmit}>
      <input type='text' required placeholder="Enter your username" name="username" onChange={handlechange}/>
      <input type='password' required placeholder="Enter your password" name="password" onChange={handlechange}/>
      <button type="submit">Submit</button>
    </form>
    </>
  )
}

export default Login