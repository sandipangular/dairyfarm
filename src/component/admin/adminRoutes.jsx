import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Pagelayout from "../layout/pagelayout/layout";
import Dashboard from "../admin/dashboard/dashboard";
import Settings from "../admin/settings/settings";
import Users from "../admin/users/users";
import ConfigurationRoutes from '../admin/configurations/configurationRoutes';

const AdminRoutes = () => {
    return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route element={<Pagelayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="/configurations/*" element={<ConfigurationRoutes />} />
          <Route path="settings" element={<Settings />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </Suspense>
    )
}
export default AdminRoutes;