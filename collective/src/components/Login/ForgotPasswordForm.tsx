import { Button, Box, Typography, FormControl } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { resetSchema } from '../../validations/resetValidation';
import Input from '../Reusable/formElements/Input';
import PrimaryButton from '../Reusable/formElements/PrimaryButton';

interface ForgotPasswordFormProps {
  setActiveScreen: (screen: number) => void;
}

const defaultValues = {
  resetEmail: '',
};
const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  setActiveScreen,
}) => {
  const methods = useForm<typeof defaultValues>({
    resolver: yupResolver(resetSchema),
    defaultValues,
  });
  const { handleSubmit } = methods;
  const onResetPassword = () => {
    setActiveScreen(1);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '3rem',
      }}
    >
      <Box>
        <Typography
          sx={{
            fontSize: '2rem',
            fontWeight: 'bold',
            mb: '1rem',
            color: 'black',
          }}
        >
          Forgot Password?
        </Typography>
        <Typography variant="body1" sx={{ color: '#6b7280' }}>
          Please enter the email you would like your password reset information
          sent to
        </Typography>
      </Box>
      <FormProvider {...methods}>
        <FormControl component="form" onSubmit={handleSubmit(onResetPassword)}>
          <Box display="flex" flexDirection="column" gap={2}>
            <Input
              name="resetEmail"
              maxLength={35}
              placeholder="Enter Email Address"
              label="Reset Email"
              variant="outlined"
            />

            <PrimaryButton type="submit">Request Reset Link</PrimaryButton>
            <Button
              onClick={() => setActiveScreen(1)}
              sx={{
                color: 'var(--contrast)',
                fontSize: '12px',
                fontWeight: 'bold',
                background: 'none',
                marginTop: '1rem',
              }}
            >
              Back to Login
            </Button>
          </Box>
        </FormControl>
      </FormProvider>
    </Box>
  );
};

export default ForgotPasswordForm;
