import './index.css'
import Home from './components/Home.jsx';
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import {Routes,Route,Link} from 'react-router-dom'

function App(){
  
  return(
    <>
  <nav className='bg-gradient-to-r from-blue-500 to-purple-500 text-2xl text-shadow-white p-5 justify-around flex hover:pointer'>
    <Link className=' hover:text-gray-300' to='/Home'>Home</Link>
    <Link className=' hover:text-gray-300' to='/About'>About</Link>
    <Link className=' hover:text-gray-300' to='/Contact'>Contact</Link>
  </nav>
  <Routes>
    <Route path='/Home' element={<Home/>}/>
    <Route path='/About' element={<About/>}/>
    <Route path='/Contact' element={<Contact/>}/>
  </Routes>
    </>

  )
}

export default App;