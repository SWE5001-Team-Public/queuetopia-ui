import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './providers/AuthProvider';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NotFound from './404';
import RedirectRoute from './RedirectRoute';

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route
            path='/'
            element={<Home />}
          />

          {/* Redirect to profile if logged in */}
          <Route element={<RedirectRoute />}>
            <Route
              path='/login'
              element={<Login />}
            />
            <Route
              path='/register'
              element={<Register />}
            />
          </Route>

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

      <Toaster />
    </>
  );
}

export default App;
