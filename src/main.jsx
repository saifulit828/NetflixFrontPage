import { createRoot } from 'react-dom/client'
import './index.css'

// import { LogInApp } from './NewLogin/LogInApp'
// import './NewLogin/login.css'

import '@coreui/coreui/dist/css/coreui.min.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import TikTakTeoApp from './TikTakTeo/TikTakTeoApp'

// import { BrowserRouter as Router } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  // <Router>
  //   <LogInApp />
  // </Router>
  <TikTakTeoApp/>
)