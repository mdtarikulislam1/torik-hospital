import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { Routs } from './Routes/Routs.jsx'
import Loading from './Components/Loading.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>

<RouterProvider router={Routs} fallbackElement={<Loading/>}/>
  </StrictMode>,
)
