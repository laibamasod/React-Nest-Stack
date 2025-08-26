import * as yup from 'yup';
import { PersonalSchema, ResidencySchema, BvnSchema } from '../types/types';

export const formValidation: [
  yup.ObjectSchema<PersonalSchema>,
  yup.ObjectSchema<ResidencySchema>,
  yup.ObjectSchema<BvnSchema>,
] = [
  //personal
  yup.object({
    name: yup
      .string()
      .required('Name is required')
      .min(3, 'Name must be at least 3 characters')
      .max(30, 'Name cannot exceed 30 characters')
      .matches(
        /^[A-Za-z\s.'-]+$/,
        'Name can only contain letters, spaces, dots, apostrophes, or hyphens'
      ),
    email: yup
      .string()
      .required('Email is required')
      .email('Enter a valid email address'),
    password: yup
      .string()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters')
      .max(20, 'Password cannot exceed 20 characters')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{6,20}$/,
        'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character'
      ),
    termsAndConditions: yup
      .boolean()
      .oneOf([true], 'You must accept the terms and conditions')
      .required('You must accept the terms and conditions'),
  }),

  //residency
  yup.object({
    phoneNumber: yup
      .string()
      .required('Phone number is required')
      .matches(
        /^\+(\d{1,3})?(\d{12,18})$/,
        'Phone number must start with "+" followed by digits'
      )
      .max(20, 'Phone number cannot exceed 20 characters'),
    address: yup
      .string()
      .required('Address is required')
      .min(10, 'Address must be at least 10 characters')
      .max(80, 'Address cannot exceed 80 characters'),
    countryOfResidence: yup.string().required('Country is required'),
  }),

  //bvn
  yup.object({
    bankVerificationNumber: yup
      .string()
      .required('BVN is required')
      .matches(/^\d{11}$/, 'BVN must be 11 digits'),
  }),
];
