import { createRoot } from 'react-dom/client'
<<<<<<< HEAD
import './index.css';
import '@coreui/coreui/dist/css/coreui.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
// import { CalculatorApp } from './CalculatorApp/CalculatorApp';
// import { TikTakApp } from './TikTakTeo/TikTakApp';
// import TemApp from './Template/TemAPp';
// import UserApp from './UserAPI/UserApp';
import { LogInApp } from './NewLogin/LogInApp';
import './NewLogin/login.css';
// import CalApp from './Calculator/CalApp';
// import App3 from './App3';
import { BrowserRouter as Router } from 'react-router-dom';
// import { App2 } from './App2';
// import AuthProvider from './HomeComponents/AuthProvider';
// import App2 from './App2';

createRoot(document.getElementById('root')).render(
    // <Router>
    //  <AuthProvider>
    //   <App2/>
    // </AuthProvider>
    // </Router>
    // <App3/>
//    <CalApp/>  
  <Router>
    <LogInApp/>
  </Router>
  // <UserApp/>
  // <Router>
  //   <TemApp/>
  // </Router>
  // <TikTakApp/>
  // <CalculatorApp/>
=======
import './index.css'
import App from './App.jsx';
import '@coreui/coreui/dist/css/coreui.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import { BrowserRouter as Router } from 'react-router-dom';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

createRoot(document.getElementById('root')).render(
    <Router>
      <App />
    </Router>
>>>>>>> 7fb16689e09b0bd3312f9e84ace0845722992a6f
)
