import {BrowserRouter as Router,Routes, Route} from 'react-router-dom';
import './App.css';
import Login from './Components/Pages/Login/Login.jsx';
import Home from './Components/Pages/Home/Home.jsx';
import VideoPlayer from './Components/Pages/VideoPlayer/VideoPlayer.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:trailerKey' element={<VideoPlayer/>}/>
      </Routes>
    </Router>
  );
}

export default App;
