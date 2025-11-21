import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx';
import '@coreui/coreui/dist/css/coreui.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import CalApp from './Calculator/CalApp';
// import App3 from './App3';
// import { BrowserRouter as Router } from 'react-router-dom';
// import { App2 } from './App2';
// import AuthProvider from './HomeComponents/AuthProvider';
// import App2 from './App2';

createRoot(document.getElementById('root')).render(
    // <Router>
    // {/* <App /> */}
    // {/* <AuthProvider>
    //   <App2/>
    // </AuthProvider>
    // </Router> */}
    // <App3/>
   <CalApp/>
)
