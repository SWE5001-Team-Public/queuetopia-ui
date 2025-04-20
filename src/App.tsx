import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './providers/AuthProvider';
import ProtectedRoute from './ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NotFound from './404';
import RedirectRoute from './RedirectRoute';
import ManageCompanies from './pages/company/ManageCompanies';
import { Tooltip } from 'react-tooltip';
import ManageStores from './pages/company/{companyId}/store/ManageStores';
import { ToasterWithLimit } from './ToasterWithLimit';
import ManageQueues from './pages/company/{companyId}/store/{storeId}/queue/ManageQueue';
import QueueQR from './pages/queue/{queueId}/QueueQR';
import ReservationPage from './pages/queue/join/ReservationPage';
import ReservationStatusPage from './pages/queue/status/{queueId}/ReservationStatusPage';
import ManageReservation from './pages/company/{companyId}/store/{storeId}/queue/{queueId}/ManageReservation';
import ConfirmEmail from './pages/ConfirmEmail';
import { SpeedInsights } from '@vercel/speed-insights/react';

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

          <Route
            path='/queue/:queueId'
            element={<QueueQR />}
          />

          <Route
            path='/queue/join/:queueId'
            element={<ReservationPage />}
          />

          <Route
            path='/queue/status/:queueId'
            element={<ReservationStatusPage />}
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
            <Route
              path='/confirm'
              element={<ConfirmEmail />}
            />
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path='/profile'
              element={<Profile />}
            />

            {/* Manage Company Routes */}
            <Route path={'/company'}>
              <Route
                path='/company/manage'
                element={<ManageCompanies />}
              />

              <Route
                path='/company/:companyId/store/manage'
                element={<ManageStores />}
              />

              <Route
                path='/company/:companyId/store/:storeId/queue/manage'
                element={<ManageQueues />}
              />

              <Route
                path='/company/:companyId/store/:storeId/queue/:queueId/reservation/manage'
                element={<ManageReservation />}
              />
            </Route>
          </Route>

          <Route
            path='*'
            element={<NotFound />}
          />
        </Routes>
      </AuthProvider>

      <ToasterWithLimit limit={3} />

      <Tooltip id='tooltip' />

      <SpeedInsights />
    </>
  );
}

export default App;
