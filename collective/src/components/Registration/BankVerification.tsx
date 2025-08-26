import { Button, Box, Typography, FormControl } from '@mui/material';
import { StepProps } from '../../types/types';
import Input from '../Reusable/formElements/Input';
import PrimaryButton from '../Reusable/formElements/PrimaryButton';
import { useFormContext } from 'react-hook-form';

const BankVerification: React.FC<StepProps> = ({ handleNext, handleBack }) => {
  const {
    formState: { isSubmitting, errors },
  } = useFormContext();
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
            STEP 03/03
          </Typography>
          <Typography
            sx={{
              fontSize: '14px',
              color: 'var(--contrast)',
              fontWeight: 'bold',
              mt: '4px',
            }}
          >
            Bank Verification
          </Typography>
        </Box>
      </Box>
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
            name="bankVerificationNumber"
            maxLength={11}
            placeholder="BVN"
            label="Bank Verification Number"
            variant="outlined"
          />

          {/* Error Message */}
          {errors.root?.serverError && (
            <Typography color="error">
              {errors.root.serverError.message}
            </Typography>
          )}
          <PrimaryButton onClick={handleNext} disabled={false}>
            {isSubmitting ? 'Submitting...' : 'Save & Continue'}
          </PrimaryButton>
        </Box>

        <Typography sx={{ fontSize: '15px', textAlign: 'center', mt: '1rem' }}>
          🔒 Your info is safely secured
        </Typography>
      </FormControl>
    </Box>
  );
};

export default BankVerification;
