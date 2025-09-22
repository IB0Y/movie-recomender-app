import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Login from './pages/Auth/Login'
import Navbar from './components/Navbar'
import Signup from './pages/Auth/Signup'
import Favorites from './pages/Favorites'

function App() {


  return (
    <div className='flex flex-col mb-10'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie/:id' element={<MovieDetails />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/favorites' element={<Favorites />} />
      </Routes>
    </div>
  )
}

export default App
