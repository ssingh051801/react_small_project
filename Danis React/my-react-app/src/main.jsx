import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NavBar from './NavBar.jsx'
import MyComp1 from './MyComp1.jsx'
import MyComp2 from './MyComp2.jsx'
import MyComp3 from './MyComp3.jsx'
import MyComp4 from './assets/MyComp4.jsx'
import NavComp from './NavComp.jsx'
import MyComp5 from './MyComp5.jsx'
import MyComp7 from './MyComp7.jsx'
import MyComp8 from './MyComp8.jsx'
import MyComp9 from './MyComp9.jsx'
import MyComp10 from './MyComp10.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  {/* <MyComp5 name='Sachine' /> */}
  {/* < MyComp7 isValid='true'/> */}

  <MyComp9/>
  {/* <NavBar/> */}

     <App />
    {/* <MyComp5/> */}
    {/* <MyComp1 />
    <MyComp2 /> */}
    {/* <MyComp3 /> */}
    {/* <MyComp4 /> */}
    {/* <NavComp/> */}
  </StrictMode>,
)
