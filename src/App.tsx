import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { AuthProvider } from './context/authContext';
import NotFound from './404';

function App() {
  return (
    <>
      <Toaster />

      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route
            path='/'
            element={<Home />}
          />
          <Route
            path='/login'
            element={<Login />}
          />
          <Route
            path='/register'
            element={<Register />}
          />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path='/profile'
              element={<Profile />}
            />
          </Route>

          <Route
            path='*'
            element={<NotFound />}
          />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
