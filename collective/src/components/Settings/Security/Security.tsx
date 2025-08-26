import {
  Box,
  Typography,
  Link,
  useTheme,
  useMediaQuery,
  FormControl,
} from '@mui/material';
import PrimaryButton from '../../Reusable/formElements/PrimaryButton';
import {
  defaultSecurityValues,
  SecurityFormValues,
} from '../../../types/types';
import { FormProvider, useForm } from 'react-hook-form';
import Input from '../../Reusable/formElements/Input';
const Security = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const methods = useForm<SecurityFormValues>({
    defaultValues: defaultSecurityValues,
  });
  const { handleSubmit } = methods;
  const onSubmit = (data: SecurityFormValues) => {
    console.log(data);
  };
  return (
    <FormProvider {...methods}>
      <FormControl component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            maxWidth: '600px',
          }}
        >
          {/* Title */}
          <Typography variant={isMobile ? 'h6' : 'h5'} fontWeight="bold">
            Security
          </Typography>

          <Box display="flex" flexDirection="column" gap={2}>
            <Typography variant="body1" fontWeight="bold">
              Email address
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', sm: 'center' },
              }}
            >
              <Typography
                variant="body2"
                fontSize={isMobile ? '0.7rem' : '0.8rem'}
              >
                Your email address is{' '}
                <Link sx={{ color: 'black', fontWeight: 'bold' }} href="#">
                  emailis@example.com
                </Link>
              </Typography>
              <Link
                href="#"
                variant="body2"
                fontSize={isMobile ? '0.7rem' : '0.8rem'}
              >
                Change
              </Link>
            </Box>
          </Box>

          <Box display="flex" flexDirection="column" gap={3}>
            <Typography variant="body1" fontWeight="bold">
              Password
            </Typography>
            <Box
              display="flex"
              gap={3}
              sx={{
                flexDirection: { xs: 'column', md: 'row' },
              }}
            >
              <Input
                variant="outlined"
                name="newPassword"
                label="New password"
                type="password"
                sx={{
                  minWidth: { xs: 235 },
                  flex: 1,
                  backgroundColor: 'white',
                }}
              />
              <Input
                variant="outlined"
                name="oldPassword"
                label="Current password"
                type="password"
                sx={{
                  minWidth: { xs: 235 },
                  flex: 1,
                  backgroundColor: 'white',
                }}
              />
            </Box>
            <Typography
              variant="body2"
              fontSize={isMobile ? '0.7rem' : '0.8rem'}
            >
              Can't remember your current password?{' '}
              <Link sx={{ display: { xs: 'block', sm: 'inline' } }} href="#">
                Reset your password
              </Link>
            </Typography>
            <PrimaryButton
              sx={{
                height: isMobile ? '15px' : '40px',
                width: isMobile ? '130px' : '150px',
                fontSize: isMobile ? '0.69rem' : '0.8rem',
              }}
            >
              Save password
            </PrimaryButton>
          </Box>

          <Box display="flex" gap={3} flexDirection="column">
            <Typography variant="body1" fontWeight="bold">
              Delete Account
            </Typography>
            <Typography
              variant="body2"
              fontSize={isMobile ? '0.7rem' : '0.8rem'}
            >
              Would you like to delete your account?
              <Typography
                sx={{ display: 'block' }}
                variant="body2"
                fontSize={isMobile ? '0.65rem' : '0.8rem'}
              >
                This account contains 1388 posts. Deleting your account will
                remove all the content associated with it.
              </Typography>
            </Typography>
            <Link href="#" color="error" variant="body2">
              I want to delete my account
            </Link>
          </Box>
        </Box>
      </FormControl>
    </FormProvider>
  );
};

export default Security;
