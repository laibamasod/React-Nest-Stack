import React from 'react';
import { Button, ButtonProps, useMediaQuery, useTheme } from '@mui/material';

const SecondaryButton: React.FC<ButtonProps> = (props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const defaultStyles: ButtonProps['sx'] = {
    textTransform: 'capitalize',
    border: '1px solid #A4A4CB',
    height: isMobile ? '15px' : '40px',
    width: isMobile ? '130px' : '150px',
    fontSize: isMobile ? '0.6rem' : '0.8rem',
    backgroundColor: 'white',
    py: '18px',
    borderRadius: '5px',
    p: 2,
    color: 'black',
    '&:hover': {
      backgroundColor: 'black',
      color: 'white',
    },
  };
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

export default SecondaryButton;
