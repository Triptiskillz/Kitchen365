import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import MainPage from "./pages/MainPage";
import AuthPage from "./pages/AuthPage";
import "./App.css";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<MainPage />} />

        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <AuthPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
