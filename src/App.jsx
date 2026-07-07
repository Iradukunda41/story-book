import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddPage from "./pages/Addpage";
import Story from "./pages/story";
import EditPage from "./pages/EditPage";

import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import VerifyEmail from "./components/VerifyEmail";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import CreateCourse from "./components/CreateCourse";
import MyCourses from "./components/MyCourses";
import BulkAttendance from "./components/BulkAttendance";
import CourseStats from "./components/CourseStats";
import AttendanceClaims from "./components/AttendanceClaims";
import EnrolledStudents from "./components/EnrolledStudents";
import RaiseClaim from "./components/RaiseClaim";

export default function App() {
  return (
    <Routes>
      {/* Existing story routes */}
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<AddPage />} />
      <Route path="/story/:id" element={<Story />} />
      <Route path="/edit/:id" element={<EditPage />} />

      {/* Auth routes */}
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Supervisor routes */}
      <Route path="/create-course" element={<CreateCourse />} />
      <Route path="/my-courses" element={<MyCourses />} />
      <Route path="/attendance/:courseId" element={<BulkAttendance />} />
      <Route path="/course-stats/:courseId" element={<CourseStats />} />
      <Route path="/attendance-claims" element={<AttendanceClaims />} />
      <Route path="/enrollments/:courseId" element={<EnrolledStudents />} />
      <Route path="/raise-claim" element={<RaiseClaim />} />
    </Routes>
  );
}