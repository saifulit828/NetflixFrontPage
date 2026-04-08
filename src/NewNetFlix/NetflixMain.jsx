import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import NetflixApp from "./NetflixApp";
import './netflix.scss';
import './netflixhome.css';
// responsive css
import './allresponsive.css';
import '../index.css';
import '@coreui/coreui/dist/css/coreui.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
createRoot(document.getElementById('root2')).render(
     <Router>
         <NetflixApp/>
     </Router>
)