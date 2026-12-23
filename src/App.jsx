import { Suspense, lazy } from 'react'
import Portfolio from './pages/Portfolio.jsx'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import ProtectedRoute from './components/ui/ProtectedRoute.jsx';
import { AuthProvider } from './features/auth/AuthContext.jsx';

// Phase 4/6: admin code (incl. JWT auth) is split out of the
// public bundle and loaded only when an admin route is visited.
const Admin = lazy(() => import('./features/auth/components/AdminLogin.jsx'));
const DashBoard = lazy(() => import('./features/dashboard/components/Dashboard.jsx'));

const RouteFallback = () => (
  <div className="grid min-h-screen place-items-center" role="status" aria-label="Loading">
    <span className="h-10 w-10 animate-spin rounded-full border-2 border-current border-t-transparent opacity-60 motion-reduce:animate-none" />
  </div>
);

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
    <Router>
     <Suspense fallback={<RouteFallback />}>
     <Routes>
      <Route    path='/' element={<Portfolio/>}/>
      <Route    path='/ZeeshanAhmad4414/Admin' element={<AuthProvider><Admin/></AuthProvider>}/>
      <Route
        path='/Admin/Dashboard/*'
        element={
          <AuthProvider>
            <ProtectedRoute>
              <DashBoard />
            </ProtectedRoute>
          </AuthProvider>
        }
      />
      <Route path='*' element={<Navigate to='/' replace/>}/>
      </Routes>
     </Suspense>
    </Router>
    </MotionConfig>
  )
}

export default App
