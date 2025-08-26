import Banner from '../Reusable/Banner';
import { useEffect, useState } from 'react';
import Step from './Step';
import { Box } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { formValidation } from '../../validations/formValidation';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { RegFormData } from '../../types/types';
import { AxiosError } from 'axios';
import axios from '../../api/axios';
import { REGISTER_URL } from '../../api/endpoints';
import useAuth from '../../hooks/useAuth';
const defaultValues = {
  name: '',
  email: '',
  password: '',
  termsAndConditions: false,
  phoneNumber: '',
  address: '',
  countryOfResidence: '',
  bankVerificationNumber: '',
};

const IndividualAccount = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (auth?.accessToken) {
      navigate('/feed', { replace: true });
    }
  }, [auth, navigate]);
  const [activeStep, setActiveStep] = useState(1);
  const methods = useForm({
    resolver: yupResolver<RegFormData>(formValidation[activeStep - 1]),
    defaultValues,
  });
  const { handleSubmit, setError } = methods;
  const handleNext = handleSubmit(async () => {
    console.log(methods.getValues());
    const formData = methods.getValues();
    if (activeStep < 3) {
      setActiveStep((prev) => prev + 1); // Move to the next step
    } else {
      try {
        const response = await axios.post(REGISTER_URL, formData, {
          headers: { 'Content-Type': 'application/json' },
        });

        console.log('Signup Response:', response.data);

        // Navigate to login after successful signup
        navigate('/login');
      } catch (error) {
        const axiosError = error as AxiosError<{ message?: string }>;

        // Use RHF's `setError` to show validation errors
        setError('root.serverError', {
          type: 'server',
          message: axiosError.response?.data?.message || 'Signup failed.',
        });

        console.error('Signup Error:', axiosError);
      }
    }
  });

  const handleBack = () => {
    if (activeStep > 1) {
      setActiveStep((prev) => prev - 1);
    }
  };

  return (
    <Box className="container">
      {/* Left Section - Blue Banner */}
      <Banner />

      {/* Right Section - Content */}
      <Box className="content">
        <FormProvider {...methods}>
          <Step
            activeStep={activeStep}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        </FormProvider>
      </Box>
    </Box>
  );
};

export default IndividualAccount;
