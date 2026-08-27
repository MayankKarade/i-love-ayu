import { Routes, Route } from "react-router";
import HomePage from "./components/pages/Home/HomePage";
import Header from "./components/layout/Header";
import AboutPage from "./components/pages/About/AboutPage";
import SignUp from "./components/pages/Authentication/SignUp/SignUp";
import Footer from "./components/layout/Footer";
import Login from "./components/pages/Authentication/Login/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppLayout from "./components/pages/AppLayout";
import StudentDashboard from "./components/pages/StudentDashboard/StudentDashboard";
import CoursesPage from "./components/pages/StudentDashboard/CoursesPage";
import Library from "./components/pages/StudentDashboard/Library";
import PracticeQuiz from "./components/pages/StudentDashboard/PracticeQuiz";
import Programs from "./components/pages/Programs/Programs";
import Subjects from "./components/pages/Subjects/Subjects";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route element={<AppLayout />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/courses" element={<CoursesPage />} />
          <Route path="/student/library" element={<Library />} />
          <Route path="/student/practice-quiz" element={<PracticeQuiz />} />
        </Route>
      </Routes>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        draggable
        theme="light"
      />
    </>
  );
}

export default App;
