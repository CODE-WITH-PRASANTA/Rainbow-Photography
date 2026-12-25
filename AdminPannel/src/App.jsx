
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";

import Gallary from "./Components/Gallary/Gallary";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Testimonial from "./Components/Testimonial/Testimonial";
import TeamMember from "./Components/TeamMember/TeamMember";
import ColdLead from "./Components/ColdLead/ColdLead";
import Enquiry from "./Components/Enquiry/Enquiry";
import Login from "./Components/Login/Login";
import Myprofile from "./Components/Myprofile/Myprofile";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import Blog from "./Components/Blog/Blog";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute/>}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/gallary" replace />} />

            <Route path="gallary" element={<Gallary />} />
            <Route path="blog" element={<Blog/>} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="testimonial" element={<Testimonial />} />
            <Route path="team-member" element={<TeamMember />} />
            <Route path="cold-lead" element={<ColdLead />} />
            <Route path="enquiries" element={<Enquiry />} />
            <Route path="profile" element={<Myprofile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
