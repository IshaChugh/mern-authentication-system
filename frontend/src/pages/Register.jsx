import { useState } from "react";
import "./Register.css";

export default function Register(){
    const [formData,setFormData]=useState({
        username:"",
        email:"",
        password:"",
        confirmPassword: ""
    });
    const [message,setMessage]=useState(null);
    const [isLoading,setIsLoading]=useState(false);
    const handleInputChange=(e)=>{
  

        setFormData((prevData)=>({
            
                ...prevData,
                [e.target.name]:e.target.value
            
        }));
    }
    const handleSubmit=async (e)=>{
        setMessage(null);
        e.preventDefault();
        if(formData.password!==formData.confirmPassword){
            setMessage("Both Passwords do not match !");
            return;
        }
        setIsLoading(true);
        const data={
                username:formData.username,
                email:formData.email,
                password:formData.password
            };
        const requestOptions={
            method:"POST",
            headers:{
                "Content-Type": "application/json"
            },
            body:JSON.stringify(data)
        }
        try{
            const response=await fetch('http://localhost:5000/api/auth/register',requestOptions);
            const result=await response.json();

            if(!response.ok){
                setMessage(result.message || "Registration failed");
                return;
            }
            if(result.token){
                localStorage.setItem("accessToken", result.token);
                await handleGetMe();
            }
            setMessage(result.message || "Registration successful!");
        }catch(error){
            setMessage("Unable to connect to the server.");
        }finally{
            setIsLoading(false);
        }
        

    }
    async function handleGetMe(){
        const token=localStorage.getItem("accessToken");
        const requestOptions={
            method:"GET",
            headers:{
                Authorization:`Bearer ${token}`
            }
        }
        const response= await fetch('http://localhost:5000/api/auth/get-me',requestOptions);
        const result=await response.json();
        console.log(result);
    }
    return(
        <div className="register-container">

            <div className="register-header">
                <h1>Register New User</h1>
                <i>Please fill all your details</i>
            </div>
            <div className="register-form-container">
                <form onSubmit={handleSubmit}>
                    <div className="register-form-field">
                        <label htmlFor="username">Enter Username : </label>
                        <input type="text" id="username" name="username" value={formData.username} required onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div className="register-form-field">
                        <label htmlFor="email">Enter Email ID : </label>
                        <input type="email" id="email" name="email" value={formData.email} required onChange={handleInputChange} disabled={isLoading} />
                    </div>


                    <div className="register-form-field">
                        <label htmlFor="password">Enter Password : </label>
                        <input type="password" id="password" name="password" value={formData.password} required onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div className="register-form-field">
                        <label htmlFor="confirmPassword">Confirm Password : </label>
                        <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} required onChange={handleInputChange} disabled={isLoading} />
                    </div>



                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Registering..." : "Register"}
                    </button>

                    {message && <span className="message">{message}</span>}
                </form>
            </div>
            
        </div>

    );
}