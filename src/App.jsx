import Login from "./pages/Login";
import Register from "./pages/Register";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Project from "./pages/Project";
import Project_Details from "./pages/Project_Details";
import Team from "./pages/Team";
function App(){
  return(
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/Project" element={<Project/>}/>
        <Route path="/Project_Details" element={<Project_Details/>}/>
        <Route path="/Team" element={<Team/>}/>
      </Routes>
    </>
  )
}
export default App