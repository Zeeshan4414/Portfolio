// Phase 3 — edited version (PREPARATION ONLY, not applied, nothing pushed).
// Source: main @ e2df5c36, src/App.jsx.
// Change vs main: the whole app is wrapped in
// <MotionConfig reducedMotion="user"> so Framer Motion honours the OS
// "Reduce motion" setting everywhere. No routes or components changed.

import React from 'react'
import Portfolio from './pages/Portfolio.jsx'
import { BrowserRouter as Router, Route, Routes, Navigate} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Admin from './features/auth/components/AdminLogin.jsx';
import DashBoard from './features/dashboard/components/Dashboard.jsx';
import ProtectedRoute from './components/ui/ProtectedRoute.jsx';

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
    <Router>
     <Routes>
      <Route    path='/' element={<Portfolio/>}/>
      <Route    path='/ZeeshanAhmad4414/Admin' element={<Admin/>}/>
      <Route
        path='/Admin/Dashboard/*'
        element={
          <ProtectedRoute>
            <DashBoard />
          </ProtectedRoute>
        }
      />
      <Route path='*' element={<Navigate to='/' replace/>}/>
      </Routes>
    </Router>
    </MotionConfig>
  )
}

export default App
