import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import UploadPhoto from './pages/UploadPhoto';
import GoalSelection from './pages/GoalSelection';
import RegistrationSuccess from './pages/RegistrationSuccess';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import EditProfile from './pages/EditProfile';
import SwipeMatch from './pages/SwipeMatch';
import Matches from './pages/Matches';
import Chat from './pages/Chat';
import { useAuth } from './context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { token, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/upload-photo" element={<PrivateRoute><UploadPhoto /></PrivateRoute>} />
        <Route path="/goal-selection" element={<PrivateRoute><GoalSelection /></PrivateRoute>} />
        <Route path="/registration-success" element={<PrivateRoute><RegistrationSuccess /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
        <Route path="/edit-profile" element={<PrivateRoute><EditProfile /></PrivateRoute>} />
        <Route path="/swipe-match" element={<PrivateRoute><SwipeMatch /></PrivateRoute>} />
        <Route path="/matches" element={<PrivateRoute><Matches /></PrivateRoute>} />
        <Route path="/chat/:matchId?" element={<PrivateRoute><Chat /></PrivateRoute>} />


        <Route
          path="/"
          element={
            <PrivateRoute>
              <Navigate to="/swipe-match" replace />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
