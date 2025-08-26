import { Button, Box, Typography, FormControl } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { StepProps } from '../../types/types';
import Input from '../Reusable/formElements/Input';
import CheckBox from '../Reusable/formElements/CheckBox';
import PrimaryButton from '../Reusable/formElements/PrimaryButton';

const Personal: React.FC<StepProps> = ({ handleNext }) => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      {/* Top Section */}
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', mb: '1rem' }}
      >
        <Button
          onClick={() => navigate('/')}
          sx={{
            textTransform: 'none',
            fontSize: '16px',
            color: 'var(--text)',
            background: 'none',
          }}
        >
          &lt; Back
        </Button>
        <Box textAlign="right">
          <Typography sx={{ fontSize: '12px', color: 'var(--text)' }}>
            STEP 01/03
          </Typography>
          <Typography
            sx={{
              fontSize: '14px',
              color: 'var(--contrast)',
              fontWeight: 'bold',
              mt: '4px',
            }}
          >
            Personal Info.
          </Typography>
        </Box>
      </Box>

      {/* Main Content */}
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            mb: '1rem',
            color: 'black',
          }}
        >
          Register Individual Account!
        </Typography>
        <Typography variant="body2" sx={{ color: '#6b7280' }}>
          For the purpose of industry regulation, your details are required.
        </Typography>
      </Box>

      {/* Form Section */}
      <FormControl component="form">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
          }}
        >
          <Input
            name="name"
            maxLength={30}
            placeholder="Enter Name"
            label="Name"
            variant="outlined"
          />
          <Input
            placeholder="Enter Email"
            label="Email"
            type="email"
            maxLength={45}
            name="email"
            variant="outlined"
          />
          <Input
            name="password"
            maxLength={20}
            placeholder="Create Password"
            label="Password"
            type="password"
            variant="outlined"
          />
          <CheckBox
            name="termsAndConditions"
            label="I agree to terms & conditions"
          />

          <PrimaryButton onClick={handleNext}>Register</PrimaryButton>
        </Box>
      </FormControl>
    </Box>
  );
};

export default Personal;
