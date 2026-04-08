import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import './all.css';
const TemApp = () => {
    return (
        <div>
        <Routes>
            <Route path="/" element={<Home/>}/>
        </Routes>
        </div>
    )
}
export default TemApp;