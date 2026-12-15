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
import ProtectedRoute from "./components/ProtectedRoute";
function App(){
  return(
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Project" element={<ProtectedRoute><Project/></ProtectedRoute>}/>
        <Route path="/Project_Details" element={<ProtectedRoute><Project_Details/></ProtectedRoute>}/>
        <Route path="/Team" element={<ProtectedRoute><Team/></ProtectedRoute>}/>
        <Route path="/Tasks" element={<ProtectedRoute><Tasks/></ProtectedRoute>}/>
        <Route path="/Reports" element={<ProtectedRoute><Reports/></ProtectedRoute>}/>
        <Route path="/ChatBot" element={<ProtectedRoute><ChatBot/></ProtectedRoute>}/>
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /></ProtectedRoute>}/>
      </Routes>
    </>
  )
}
export default App