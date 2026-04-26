import { createBrowserRouter } from 'react-router';
import { ProtectedRoute } from '../Components/ProtectedRoute';
import { RoleRedirect } from '../Components/RoleRedirect';

import { Login } from '../Pages/Login/Login';
import { NotFound } from '../Pages/NotFound/NotFound';
import { DashboardLayout } from '../Layouts/DashboardLayout/DashboardLayout';

// Placeholder pages - will be replaced in later stages
const AdminDashboard = () => <div><h2>Admin Dashboard</h2><p>Coming soon...</p></div>;
const ClientDetail = () => <div><h2>Client Detail</h2><p>Coming soon...</p></div>;
const TelecomDashboard = () => <div><h2>Telecom Dashboard</h2><p>Coming soon...</p></div>;
const AntennaDetail = () => <div><h2>Antenna Detail</h2><p>Coming soon...</p></div>;
const Maintenance = () => <div><h2>Maintenance</h2><p>Coming soon...</p></div>;
const FishFarmDashboard = () => <div><h2>Fish Farm Dashboard</h2><p>Coming soon...</p></div>;
const PondDetail = () => <div><h2>Pond Detail</h2><p>Coming soon...</p></div>;
const AIReports = () => <div><h2>AI Reports</h2><p>Coming soon...</p></div>;

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <RoleRedirect />,
      },
      {
        path: 'admin',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/clients/:id',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <ClientDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: 'telecom',
        element: (
          <ProtectedRoute allowedRoles={['telecom']}>
            <TelecomDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'telecom/antenna/:id',
        element: (
          <ProtectedRoute allowedRoles={['telecom']}>
            <AntennaDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: 'telecom/maintenance',
        element: (
          <ProtectedRoute allowedRoles={['telecom']}>
            <Maintenance />
          </ProtectedRoute>
        ),
      },
      {
        path: 'fishfarm',
        element: (
          <ProtectedRoute allowedRoles={['fishfarm-normal', 'fishfarm-premium']}>
            <FishFarmDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'fishfarm/pond/:id',
        element: (
          <ProtectedRoute allowedRoles={['fishfarm-normal', 'fishfarm-premium']}>
            <PondDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: 'fishfarm/ai-reports',
        element: (
          <ProtectedRoute allowedRoles={['fishfarm-premium']}>
            <AIReports />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
