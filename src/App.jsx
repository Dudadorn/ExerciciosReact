import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ListadeExercicios from './pages/ListadeExercicios'



function App() {

    return (
        <>
      <Header/>
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/ListadeExercicios" element={<ListadeExercicios/>} />
       </Routes>

     <Footer/>
    </>
  )

}

export default App
