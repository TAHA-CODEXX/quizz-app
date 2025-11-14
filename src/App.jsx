import React from 'react'
import { BrowserRouter,Routes,Route, } from 'react-router-dom'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Accueil from './pages/Home'
import Quiz from './pages/quiz'
import Result from './pages/Result'


export default function App() {
  return (
 <BrowserRouter>
   <Navbar/>
  <Routes>
     <Route path='/' element={<Accueil/>} />
     <Route path='/Quiz' element={<Quiz/>} />
     <Route path='/Result' element={<Result/>} />
  </Routes>
   <Footer />
 </BrowserRouter>
  )
}