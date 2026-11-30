import './App.css'
import Products from './Products'
import Recipe from './Recipe'
import{BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './Home'
import Header from './Header'
import Register from './Register'
import Gallery from './Gallery'
import Login from './Login'

function App() {

  return (
    <>
      
      <BrowserRouter>
      
      <Routes>       
        <Route path = "/login" element = {<Login/>}/>
        <Route path = "/gallery" element = {<Gallery/>}/>
        <Route path = "/register" element = {<Register/>}/>
        <Route path = "/recipes" element = {<Recipe/>}/>
        <Route path = "/products" element = {<Products/>}/>
        <Route path = "/home" element = {<Home/>}/>
      </Routes>
      </BrowserRouter>
      {/* <Recipe/>
      <Products/> */}
    </>
  )
}

export default App
