

import './App.css'
import{Route ,Routes,Link , useNavigate} from 'react-router-dom'
import { useState ,useRef ,useReducer} from 'react'
import Notfound from './pages/Notfound'
import Home from './pages/Home'
import BusinessSubPage from './pages/BusinessSubPage'
import ContactPage from './pages/ContactPage'
import ServiceSubPage from './pages/ServiceSubPage'

function App() {

  // 스위치문처럼 경로에 따라 다른 컴포넌트 랜더링
  return (
    <>
   
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='business' element={<BusinessSubPage/>}/>
      <Route path='contactpage' element={<ContactPage/>}/>
      <Route path='test' element={<ServiceSubPage/>}/>
      <Route path='*' element={<Notfound/>}/>
    </Routes>
    </>
  )
}

export default App
