import React, { useEffect, useState } from "react"
import Header from "./Header";

function Recipe()
{
    let [food,setFood] = useState([]);
    useEffect(() => {
        fetch("https://dummyjson.com/recipes")//Promise
        .then((data) => {
            return data.json();
        })
        .then((res) => {
            console.log(res.recipes)
            setFood(res.recipes)
            
        })
        .catch((err) => {
            console.log(err)
        })
    },[])
    // console.log(food)
    return (
        <>
        <Header/>
            <h1>RECIPES</h1>
            <div className="cont">
            {
                food.map((ele,idx,arr) => {
                    return(
                        <>
                        <div className="foodbox">
                            <h1>{ele.name}</h1>
                            <img src={ele.image} alt="" />
                            <h2>Rating : {ele.rating}</h2>
                            <h2>Ingredients : {ele.ingredients}</h2>
                            <h2>Instructions : {ele.instructions}</h2>
                        </div>
                        </>
                    )
                })
            }
            </div>
        </>
    )
}
export default Recipe

//       "cuisine": "Italian",
//       "caloriesPerServing": 300,
//       "tags": [
//         "Pizza",
//         "Italian"
//       ],
//       "userId": 166,
//       "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
//       "rating": 4.6,
//       "reviewCount": 98,
//       "mealType": [
//         "Dinner"
//       ]