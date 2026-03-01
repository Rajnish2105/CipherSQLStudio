import "./App.scss";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./mainLayout";
import LandingPage from "./pages/landing/LandingPage";
import HomePage from "./pages/home/HomePage";
import SqlEditorPage from "./pages/sql/SqlEditorPage";
import AboutPage from "./pages/about/AboutPage";
import AuthPage from "./pages/auth/AuthPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/sql/:id" element={<SqlEditorPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Route>
    </Routes>
  );
}

export default App;
