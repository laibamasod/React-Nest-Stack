import { Button, Box, Typography, FormControl } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../validations/loginValidation';
import Input from '../Reusable/formElements/Input';
import PrimaryButton from '../Reusable/formElements/PrimaryButton';
import axios from '../../api/axios';
import { AuthContextType, LoginFormProps } from '../../types/types';
import { LOGIN_URL } from '../../api/endpoints';
import { AxiosError } from 'axios';
import useAuth from '../../hooks/useAuth';

const defaultValues = {
  email: '',
  password: '',
};

const LoginForm: React.FC<LoginFormProps> = ({ setActiveScreen }) => {
  const { setAuth } = useAuth() as AuthContextType;
  const location = useLocation();
  const from = location.state?.from?.pathname || '/feed';
  const navigate = useNavigate();
  const methods = useForm<typeof defaultValues>({
    resolver: yupResolver(loginSchema),
    defaultValues,
    mode: 'onChange',
  });
  const {
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;
  const onSubmit = async () => {
    try {
      const response = await axios.post(LOGIN_URL, methods.getValues(), {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      });
      setAuth(response?.data);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login Error:', err);
      const axiosError = err as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        methods.setError('root.serverError', {
          type: 'server',
          message: axiosError.response.data.message,
        });
      }
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontSize: '2rem',
            fontWeight: 'bold',
            mb: '1rem',
            color: 'black',
          }}
        >
          Login
        </Typography>
        <Typography variant="body1" sx={{ color: '#6b7280' }}>
          Please sign in to continue
        </Typography>
      </Box>
      <FormProvider {...methods}>
        <FormControl component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box display="flex" flexDirection="column" gap={2}>
            <Input
              name="email"
              maxLength={35}
              placeholder="Enter Email Address"
              label="Email"
              variant="outlined"
            />
            <Input
              name="password"
              maxLength={20}
              placeholder="Enter Password"
              label="Password"
              variant="outlined"
              type="password"
            />

            <Box textAlign="right">
              <Button
                variant="text"
                sx={{
                  color: 'var(--contrast)',
                  background: 'none',
                  fontWeight: 'bold',
                }}
                onClick={() => setActiveScreen(2)}
              >
                Forgot Password?
              </Button>
            </Box>
            {/* Error Message */}
            {errors.root?.serverError && (
              <Typography color="error">
                {errors.root.serverError.message}
              </Typography>
            )}
            <PrimaryButton type="submit">
              {isSubmitting ? 'Logging in...' : 'Login'}
            </PrimaryButton>

            <Box textAlign="center" mt={2}>
              <Typography variant="body2">
                Don't have an account?{' '}
                <Button
                  variant="text"
                  sx={{
                    color: 'var(--contrast)',
                    background: 'none',
                    fontWeight: 'bold',
                  }}
                  onClick={() => navigate('/register')}
                >
                  Register
                </Button>
              </Typography>
            </Box>
          </Box>
        </FormControl>
      </FormProvider>
    </Box>
  );
};

export default LoginForm;
