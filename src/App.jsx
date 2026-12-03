import Mobiles from "./Components/Mobiles";
import Watches from "./Components/Watches";

import { useState } from "react";

function App()
{
  return (
    <>
    <h1 id = "Title">PlipKart🛒</h1>
    
    {/* Calling the component Watches  */}
    <Watches/>
    <br></br>
    <Mobiles/>
    
    </>
  )
}

export default App;