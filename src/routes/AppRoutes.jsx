import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../component/auth/login/login";
import AdminRoutes from "../component/admin/adminRoutes";
import PageNotFound from "../component/common/PageNotFound/PageNotFound";
import Signup from '../component/auth/signup/signup'
// // Lazy load your components
// const Dashboard = lazy(() => import("../component/layout/pagelayout/layout"));

const AppRoutes = () => {
  return (
    // Suspense shows a fallback UI while the component is being fetched
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Login />} />  
        <Route path="/login" element={<Login />} />    
        <Route path="/signup" element={<Signup />} />    
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="*" element={<PageNotFound />} />  
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
