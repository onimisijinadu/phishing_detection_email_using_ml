import React from 'react';

import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from 'react-router';

import { Dashboard } from "./pages/dashboard";
import {About} from "./pages/about";
import {DashboardLayout} from "./pages/dashboardlayout"


export const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/" element={<DashboardLayout />} >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        </Route>
                          {/* Catch-all 404 redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};