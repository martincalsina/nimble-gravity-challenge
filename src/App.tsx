import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './components/home/home';
import Apply from './components/apply/apply';

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/apply/:id/:title" element={<Apply />}/>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
