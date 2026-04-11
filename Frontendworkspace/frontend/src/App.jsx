import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import './App.css';
function App()
{
   return(
    <div className='bg-color'>
          <BrowserRouter>
            <Header/>
              <Routes>
                <Route path='/login' element={<Login/>}></Route>
              </Routes>
            <Footer/>
          </BrowserRouter>
    </div>
   )
}
export default App;