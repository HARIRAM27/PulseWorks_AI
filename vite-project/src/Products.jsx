import React, { useEffect, useState } from "react"
import Header from "./Header"
function Products(){

    let [prdt,setPrdt] = useState([])

    useEffect(() => {
        fetch("https://dummyjson.com/products")
        .then((data) => {
            // console.log(data.json())
            return data.json()
        })
        .then((res) => {
            setPrdt(res.products)
        })
        .catch((error) => {
            console.log(error)
        })
    },[])
    return(
        <>
        <Header/>
        <h1>PRODUCTS</h1>
        <div className="cont">
        {
            prdt.map((ele,idx,arr) => {
                return (
                    <>
                    <div className="foodbox">
                        <div className="box">
                        <h1>{ele.title}</h1>
                        <img src={ele.images[0]} />
                        <h2>Price : ₹{ele.price}</h2>
                        <h2>Category : {ele.category}</h2>
                        <h2>Rating : {ele.rating}/5</h2>
                        <h2>DESCRIPTION : {ele.description}</h2>
                        </div>
                    </div>
                    </>
                )
            })
        }
        </div>
        </>
    )
}

export default Products