import { createBrowserRouter } from 'react-router';
import { ProtectedRoute } from '../Components/ProtectedRoute';
import { RoleRedirect } from '../Components/RoleRedirect';

import { Landing } from '../Pages/Landing';
import { Login } from '../Pages/Login/Login';
import { NotFound } from '../Pages/NotFound/NotFound';
import { DashboardLayout } from '../Layouts/DashboardLayout/DashboardLayout';

import { AdminDashboard } from '../Pages/Admin/AdminDashboard';
import { BillingDashboard } from '../Pages/Admin/BillingDashboard';
import { ClientDetail } from '../Pages/Admin/ClientDetail';
import { UserManagement } from '../Pages/Admin/UserManagement';
import { TechnicianManagement } from '../Pages/Admin/TechnicianManagement';

import { TelecomDashboard } from '../Pages/Telecom/TelecomDashboard';
import { AntennaDetail } from '../Pages/Telecom/AntennaDetail';
import { Maintenance } from '../Pages/Telecom/Maintenance';

import { Subscription } from '../Pages/Subscription';
import { Profile } from '../Pages/Profile';

import { TechnicianDashboard } from '../Pages/Technician/TechnicianDashboard';
import { MaintenanceLog } from '../Pages/MaintenanceLog';
import { FishFarmDashboard } from '../Pages/FishFarm/FishFarmDashboard';
import { PondDetail } from '../Pages/FishFarm/PondDetail';
import { AIReports } from '../Pages/FishFarm/AIReports';
import { ROIReports } from '../Pages/ROIReports';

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
        path: 'admin/billing',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <BillingDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/users',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <UserManagement />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/technicians',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <TechnicianManagement />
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
          <ProtectedRoute allowedRoles={['telecom', 'fishfarm', 'fishfarm-ai']}>
            <Subscription />
          </ProtectedRoute>
        ),
      },
      {
        path: 'maintenance-log',
        element: (
          <ProtectedRoute allowedRoles={['admin', 'telecom', 'fishfarm', 'fishfarm-ai']}>
            <MaintenanceLog />
          </ProtectedRoute>
        ),
      },
      {
        path: 'technician',
        element: (
          <ProtectedRoute allowedRoles={['technician']}>
            <TechnicianDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'roi-reports',
        element: (
          <ProtectedRoute allowedRoles={['admin', 'telecom', 'fishfarm', 'fishfarm-ai']}>
            <ROIReports />
          </ProtectedRoute>
        ),
      },
      {
        path: 'fishfarm',
        element: (
          <ProtectedRoute allowedRoles={['fishfarm', 'fishfarm-ai']}>
            <FishFarmDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'fishfarm/pond/:id',
        element: (
          <ProtectedRoute allowedRoles={['fishfarm', 'fishfarm-ai']}>
            <PondDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: 'fishfarm/ai-reports',
        element: (
          <ProtectedRoute allowedRoles={['fishfarm-ai']}>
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
