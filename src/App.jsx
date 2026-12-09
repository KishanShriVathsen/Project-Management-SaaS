import Login from "./pages/Login";
import Register from "./pages/Register";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Project from "./pages/Project";
import Project_Details from "./pages/Project_Details";
import Team from "./pages/Team";
import Tasks from "./pages/Tasks";
import Reports from "./pages/Reports";
import ChatBot from "./pages/ChatBot";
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
        <Route path="/Tasks" element={<Tasks/>}/>
        <Route path="/Reports" element={<Reports/>}/>
        <Route path="/ChatBot" element={<ChatBot/>}/>
      </Routes>
    </>
  )
}
export default App