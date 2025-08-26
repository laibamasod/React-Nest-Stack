import React from 'react';
import { Button, ButtonProps } from '@mui/material';

const defaultStyles: ButtonProps['sx'] = {
  backgroundColor: 'var(--contrast)',
  textTransform: 'capitalize',
  color: '#fff',
  fontSize: '0.8rem',
  fontWeight: 'bold',
  py: '18px',
  borderRadius: '5px',
  transition: 'background-color 0.3s ease, transform 0.2s ease',
  '&:hover': {
    backgroundColor: '#0042a5',
    color: '#fff',
  },
  '&:disabled': {
    backgroundColor: 'var(--text)',
    cursor: 'not-allowed',
  },
};

const PrimaryButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button
      {...props}
      fullWidth
      sx={{
        ...defaultStyles,
        ...(props.sx || {}),
      }}
    >
      {props.children}
    </Button>
  );
};

export default PrimaryButton;
