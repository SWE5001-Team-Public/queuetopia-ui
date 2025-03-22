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
import ManageStores from './pages/company/{companyId}/stores/ManageStores';
import { ToasterWithLimit } from './ToasterWithLimit';
import ManageQueues from './pages/company/{companyId}/store/{storeId}/queue/ManageQueue';
import { useEffect } from 'react';
import { getQueueStatuses, getQueueTypes } from './actions/config.action';
import QueueQR from './pages/queue/{queueId}/QueueQR';

function App() {
  // Fetch configs on app load
  useEffect(() => {
    const controller = new AbortController();

    const fetchConfigQueueTypes = async () => {
      await getQueueTypes(controller.signal);
      await getQueueStatuses(controller.signal);
    };

    fetchConfigQueueTypes();

    return () => {
      controller.abort();
    };
  }, []);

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
    </>
  );
}

export default App;
