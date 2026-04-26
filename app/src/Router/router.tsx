import { createBrowserRouter } from 'react-router';
import { ProtectedRoute } from '../Components/ProtectedRoute';
import { RoleRedirect } from '../Components/RoleRedirect';

import { Landing } from '../Pages/Landing';
import { Login } from '../Pages/Login/Login';
import { NotFound } from '../Pages/NotFound/NotFound';
import { DashboardLayout } from '../Layouts/DashboardLayout/DashboardLayout';

import { AdminDashboard } from '../Pages/Admin/AdminDashboard';
import { ClientsList } from '../Pages/Admin/ClientsList';
import { ClientDetail } from '../Pages/Admin/ClientDetail';

import { TelecomDashboard } from '../Pages/Telecom/TelecomDashboard';
import { AntennaDetail } from '../Pages/Telecom/AntennaDetail';
import { Maintenance } from '../Pages/Telecom/Maintenance';

import { Subscription } from '../Pages/Subscription';
import { Profile } from '../Pages/Profile';

import { FishFarmDashboard } from '../Pages/FishFarm/FishFarmDashboard';
import { PondDetail } from '../Pages/FishFarm/PondDetail';
import { AIReports } from '../Pages/FishFarm/AIReports';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/app',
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
        path: 'admin/clients',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <ClientsList />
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
        path: 'telecom/tower/:id',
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
        path: 'profile',
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: 'subscription',
        element: (
          <ProtectedRoute allowedRoles={['telecom', 'fishfarm-normal', 'fishfarm-premium']}>
            <Subscription />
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
