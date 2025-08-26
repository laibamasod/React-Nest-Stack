// LoginScreen.tsx
import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import Banner from '../Reusable/Banner';
import LoginForm from './LoginForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { AuthContextType } from '../../types/types';

const Login = () => {
  const { auth } = useAuth() as AuthContextType;
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/feed';

  useEffect(() => {
    if (auth?.accessToken) {
      navigate(from, { replace: true });
    }
  }, [auth, navigate, from]);
  const [activeScreen, setActiveScreen] = useState(1);

  const showScreen = (screen: number) => {
    switch (screen) {
      case 1:
      default:
        return <LoginForm setActiveScreen={setActiveScreen} />;

      case 2:
        return <ForgotPasswordForm setActiveScreen={setActiveScreen} />;
    }
  };

  return (
    <Box className="container">
      {/* Left Section - Blue Banner */}
      <Banner />

      {/* Right Section - Content */}
      <Box className="content">
        <Box className="content-wrapper">{showScreen(activeScreen)}</Box>
      </Box>
    </Box>
  );
};

export default Login;
