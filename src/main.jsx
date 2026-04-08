import { createRoot } from 'react-dom/client'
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
)
