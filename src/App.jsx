import Home from "./Page/Home";
import {Routes, Route} from "react-router-dom";
import Favo from "./Page/Favo";
import NavBar from "./Components/NavBar";
import "./Css/App.css";

function App() {
  return (
    <div>
    <NavBar/>
    <main className="Main-Context"> 
    <Routes>  
      <Route path="/" element={<Home/>}/>
      <Route path="/Favo" element={<Favo/>}/>  
    </Routes>
    </main>
    </div>
  );
}

export default App;