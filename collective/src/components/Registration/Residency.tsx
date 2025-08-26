import { Button, Box, Typography, FormControl } from '@mui/material';
import { useMemo } from 'react';
import countryList from 'react-select-country-list';
import { StepProps } from '../../types/types';
import Input from '../Reusable/formElements/Input';
import CustomSelect from '../Reusable/formElements/Select';
import PrimaryButton from '../Reusable/formElements/PrimaryButton';

const Residency: React.FC<StepProps> = ({ handleNext, handleBack }) => {
  const countries = useMemo(() => countryList().getData(), []);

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
          onClick={handleBack}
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
            STEP 02/03
          </Typography>
          <Typography
            sx={{
              fontSize: '14px',
              color: 'var(--contrast)',
              fontWeight: 'bold',
              mt: '4px',
            }}
          >
            Residency Info.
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
          Complete Your Profile!
        </Typography>
        <Typography sx={{ color: '#6b7280' }}>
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
            name="phoneNumber"
            maxLength={20}
            placeholder="Enter Number"
            label="Phone Number"
            variant="outlined"
          />
          <Input
            name="address"
            maxLength={80}
            placeholder="Enter Address"
            label="Address"
            variant="outlined"
          />
          <CustomSelect
            label="Country of residence"
            data={countries}
            name="countryOfResidence"
          />

          <PrimaryButton onClick={handleNext} disabled={false}>
            Save & Continue
          </PrimaryButton>
        </Box>

        <Typography sx={{ fontSize: '15px', textAlign: 'center', mt: '1rem' }}>
          🔒 Your info is safely secured
        </Typography>
      </FormControl>
    </Box>
  );
};

export default Residency;
