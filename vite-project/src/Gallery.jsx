import React from 'react'
import { useEffect,useState } from 'react'
import Header from './Header'
function Gallery() {
    let [photos,setPhotos] = useState([])
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/photos")
        .then((data) => {
            return data.json()
        })
        .then((res) => {
            setPhotos(res)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])
  return (
    <>
        <Header/>
        <h1>GALLERY</h1>
        <div className="cont">
        {
            photos.map((ele,idx,arr) => {
                if(idx < 100){
                return(
                    <>
                    <div className="foodbox">
                        <div className="box">
                        <h1>{ele.title}</h1>
                        <img src={ele.url} id = "gal"/>
                        </div>
                    </div>
                    </>
                )
            }
            })
        }
        </div>
    </>
  )
}

export default Gallery