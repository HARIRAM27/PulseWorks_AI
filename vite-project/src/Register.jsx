import React from 'react'
import Header from './Header'
import {useForm} from 'react-hook-form'
import {z} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'

let schema = z.object({
    name:z.string().min(3,"Min Char Should Be 3"),
    email:z.string().email("Enter Valid Email"),
    age:z.coerce.number()
    .int("Age must be a whole number")
    .min(10,"Minimum age should be 10"),
    pass:z.string().regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).+$/,
        "Password must contain uppercase, lowercase, number and special character"
    ).min(8,"Minimum Length should be 8")
})
function Register() {
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm({
        resolver : zodResolver(schema)
    });
    function registerUser(data)
    {
        console.log(data);
        alert("User Created Successfully")
    }
    return (
        <>
            <div className="out">
            <div className="login">
            <h1>REGISTER</h1>
            <form onSubmit = {handleSubmit(registerUser)}>
                Name : <input type='text' placeholder='Enter Name' {...register("name")}/>
                <p>{errors.name?.message}</p>
                Email : <input type="email" placeholder='Enter Email' {...register("email")} />
                <p>{errors.email?.message}</p>
                Age : <input type= "number" placeholder='Enter Age' {...register("age")}/>
                <p>{errors.age?.message}</p>
                Password : <input type = "password" placeholder='Enter Password' {...register("pass")}/>
                <p>{errors.pass?.message}</p>
                <button type = 'submit'>Submit</button>
            </form>
            </div>
            </div>
        </>
    )
}

export default Register