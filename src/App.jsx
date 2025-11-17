import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Manager from "./pages/Manager/Manager";
import AiPlay from "./pages/AiPlay/AiPlay";
import FileOperation from "./pages/FileOperation/FileOperation";
import Profile from "./pages/Profile/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = () => {
  
  return (
    <div className="layout">
      <Navbar/>
      <ToastContainer />
      <Routes>
        <Route path="/" element= {<Dashboard/>}/>
        <Route path="/manager" element= {<Manager/>}/>
        <Route path="/ai-play" element= {<AiPlay/>}/>
        <Route path="/file-operation" element= {<FileOperation/>}/>
        <Route path="/profile" element= {<Profile/>}/>
      </Routes>
    </div>
  );
};

export default App;
