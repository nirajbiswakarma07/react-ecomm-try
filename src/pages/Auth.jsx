import { useContext, useState } from "react"
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";

const Auth = () => {
  const {signUp} = useContext(AuthContext)

  const {
    register,
    handleSubmit,
    formState:{errors}
  } = useForm();

  function formSubmit(data){
    signUp(data.email,data.password)
    alert("User Signed Up")
  }

  const [mode,setMode] = useState("signup");

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <h1 className="page-title">
            {mode==="signup" ? "Sign Up" : "Login"}
          </h1>
          <form className="auth-form" onSubmit={handleSubmit(formSubmit)}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input 
              {...register('email',{required:"Email is required"})} type="email" className="form-input" id="email" />
              {errors.email && <span className="form-error">{errors.email.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input {...register('password',{required:"Password is required",
              minLength:{
                value:6,
                message:"Password must be atleast 6 characters."
              },
              maxLength:{
                value:20,
                message:"Password must be less than 20 characters."
              }
              })} type="password" className="form-input" id="password"/>
              {errors.password && <span className="form-error">{errors.password.message}</span>}
            </div>
            <button type="submit" className="btn btn-primary btn-large">{mode==="signup" ? "Sign Up" : "Login"}</button>
          </form>
          <div className="auth-switch">
            {mode === "signup" ? (
                <p>Already have an account ?? <span className="auth-link cursor-pointer" onClick={()=> setMode("login")}>Login</span></p>
          ): <p>Don't have an account ?? <span className="auth-link cursor-pointer" onClick={()=> setMode("signup")}>Signup</span></p>}
          </div>

          
        </div>
      </div>
    </div>
  )
}

export default Auth
