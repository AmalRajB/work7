import Navbar from './components/navbar'
import { Routes,Route } from 'react-router'
import Home from './components/productlist'
import Add from './components/addproduct'
import Edit from './components/editproduct'


function App() {
  return(
    <>
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/addproduct' element={<Add/>}/>
        <Route path='/editproduct/:id' element={<Edit/>}/>



      </Routes>
    </div>
    
    </>
  )

}

export default App
