import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Pages
import Home from '../pages/Home/Home';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import Events from '../pages/Events/Events';
import PreviousEvents from '../pages/PreviousEvents/PreviousEvents';
import Gallery from '../pages/Gallery/Gallery';
import Notifications from '../pages/Notifications/Notifications';
import Contact from '../pages/Contact/Contact';
import StudentDashboard from '../pages/StudentDashboard/StudentDashboard';
import AdminDashboard from '../pages/AdminDashboard/AdminDashboard';
import ClubActivities from '../pages/ClubActivities/ClubActivities';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main Website Routes */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="previous-events" element={<PreviousEvents />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="student" element={<StudentDashboard />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="club-activities" element={<ClubActivities />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
