import { Routes,Route } from 'react-router';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Page from './components/Page';
import NavBar from'./NavBar';


function App() {

  return (<>
     <NavBar/>
     <Routes>
       <Route path="/" element={<Home />} /> 
      <Route path="/about" element={<About />} />
      <Route path="/page" element={<Page />} />
      <Route path="/contact" element={<Contact />} />
    </Routes> 
    </>
  )
}

export default App;
