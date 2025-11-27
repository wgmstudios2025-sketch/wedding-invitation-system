import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Templates from './pages/Templates';
import Guests from './pages/Guests';
export default function AppRoutes(){
  return (<Router>
    <nav style={{padding:10}}>
      <Link to='/'>Dashboard</Link> | <Link to='/templates'>Templates</Link> | <Link to='/guests'>Guests</Link>
    </nav>
    <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/templates' element={<Templates/>} />
      <Route path='/guests' element={<Guests/>} />
    </Routes>
  </Router>);
}
