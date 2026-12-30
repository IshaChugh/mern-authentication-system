import "./Register.css";

export default function Register(){
    const handleSubmit=(e)=>{
        e.preventDefault();
    }
    return(
        
            <div className="register-container">
                <div className="register-header">
                <h1>Register Here</h1>
            <i>Enter your details please</i>
            </div>
            <div className="register-form-container">
                <form onSubmit={handleSubmit} >
                <label htmlFor="username">Username : </label>
                <input type="text" id="username" name="username" required/>
               
                <label htmlFor="email">Email : </label>
                <input type="email" id="email" name="email" required/>
                
                <label htmlFor="password">Password : </label>
                <input type="password" id="password" name="password" required/>
             
                <label htmlFor="passwordConf">Confirm Password : </label>
                <input type="password" id="passwordConf" name="passwordConf" required/>
            
                <button type="submit" className="register-button">Register</button>
            </form>
            </div>
            </div>
            
        
    )
}