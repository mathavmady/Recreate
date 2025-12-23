import './App.css'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import Home from './pages/Home';
import "@fontsource/dm-sans";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import Aim from './pages/Aim';
import { Tab } from '@mui/material';
import Task from './pages/Task';
import Client from './pages/Client';
import Work from './pages/Work';
import Subscription from './pages/Subscription';
import Blog from './pages/Blog';
import Inbox from './pages/Inbox';
import Symbol from './pages/Symbol';

function App() {
 

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/aim'element={<Aim/>}/>
        <Route path='/task' element={<Task/>} />
        <Route  path='/client' element={<Client/>}/>
        <Route path='/work' element={<Work/>}/>
        <Route  path='/sub' element={<Subscription/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/inbox' element={<Inbox/>}/>
        <Route path='/symbol' element={<Symbol/>}/>
       
      </Routes>
    </Router>
  )
}

export default App
