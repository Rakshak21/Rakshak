import React, { useState } from "react";

function SimpleLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cpassword, setcPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(error);
        let newErrors={};
        console.log(email,password,error)
        if(!email){
            console.log("Error:Email is required")
            newErrors.email="Email is required";
        }
        setError(newErrors);
        if(!password){
            console.log("Error:Password is required");
            newErrors.password="Password is required";
        }
        else if(password.length<=5) newErrors.passwordLength="Enter 6 char/digits Password";
        if(password!=cpassword) newErrors.cpassword="Password doesn't Match";
        setError(newErrors);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login Form</h2>

            <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            {error && <p style={{color:"red"}}>{error.email}</p>}
            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            <br /><br />
            {error && <p style={{color:"red"}}>{error.password}</p>}
            {error && <p style={{color:"red"}}>{error.passwordLength}</p>}
            <input
                type="password"
                placeholder="Confirm Password"
                value={cpassword}
                onChange={(e) => setcPassword(e.target.value)}
                />
                <br></br>
            {error && <p style={{color:"red"}}>{error.cpassword}</p>}


            <button type="submit">Login</button>
        </form>
    );
}

export default SimpleLogin;
