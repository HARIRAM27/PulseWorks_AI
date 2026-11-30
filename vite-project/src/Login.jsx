import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form'
import {z} from 'zod'

let sch = z.object({
    email:z.string().email("Enter Valid email"),
    pass:z.string().regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).+$/,
        "Password must contain uppercase, lowercase, number and special character"
    ).min(8,"Minimum Length should be 8")
})
function Login() {
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm({
        resolver:zodResolver(sch)
    })
    
    function loginMsg(data)
    {   
        console.log(data)
        alert("LOGIN SUCCESSFULL")
    }
  return (
    <>
        <div className="out">
        <div className="login">
        <h1>LOGIN</h1>
        <form onSubmit={handleSubmit(loginMsg)}>
            Email : <input type="email" placeholder='Eg:login@gmail.com' {...register("email")}/>
            <p>{errors.email?.message}</p>
            Password : <input type="password" placeholder='Enter Password' {...register("pass")}/>
            <p>{errors.pass?.message}</p>
            <button type='submit'>LOGIN</button>
        </form>
        </div>
        </div>
    </>
  )
}

export default Login