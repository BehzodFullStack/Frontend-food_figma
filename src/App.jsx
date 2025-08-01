import './App.css'
import { Routes, Route } from 'react-router-dom'

// Sahifalar
import Homepage from './components/Homepage.jsx'
import About from './components/about.jsx'
import Menu from './components/menu.jsx'
import BookTable from './components/book.jsx'
import Contact from './components/contact.jsx'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/menu" element={<Menu />} /> 
        <Route path="/book" element={<BookTable />} /> 
        <Route path="/contact" element={<Contact/>} /> 
      </Routes>
    </>
  )
}

export default App
