import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { ActionCardProps } from '../../../types/types';
import PrimaryButton from '../../Reusable/formElements/PrimaryButton';

const ActionCard: React.FC<ActionCardProps> = ({
  imgSrc,
  title,
  subTitle,
  onButtonClick,
  buttonLabel,
  isButtonActive,
  buttonActiveColor,
  buttonInactiveColor,
}) => {
  return (
    <Grid
      item
      xs={12} // Full width on extra small screens
      md={6} // 2 items per row on medium screens
      lg={3} // 4 items per row on large screens
      xl={4}
      key={title}
      sx={{
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          border: '1px solid #ddd',
          borderRadius: '8px',
          transition: 'transform 0.3s ease',
          height: '350px',
          width: '330px',
          '&:hover': {
            cursor: 'pointer',
          },
        }}
      >
        <Box
          component="img"
          src={imgSrc}
          alt={title}
          sx={{
            width: '100%',
            height: '200px',
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
            objectFit: 'cover',
          }}
        />
        <Typography
          sx={{
            marginTop: '1rem',
            fontWeight: 'bold',
            padding: '0 1rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            width: '100%',
            color: 'black',
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            marginTop: '0.5rem',
            color: '#555',
            marginBottom: '1rem',
          }}
        >
          {subTitle}
        </Typography>
        <PrimaryButton
          onClick={onButtonClick}
          sx={{
            backgroundColor: 'transparent',
            marginTop: 'auto',
            width: '220px',
            height: '40px',
            marginBottom: '1rem',
            fontSize: '0.875rem',
            border: `1px solid ${isButtonActive ? buttonActiveColor : buttonInactiveColor}`,
            color: isButtonActive ? buttonActiveColor : buttonInactiveColor,
            '&:hover': {
              backgroundColor: isButtonActive
                ? buttonActiveColor
                : buttonInactiveColor,
              color: 'var(--background)',
              border: `1px solid ${isButtonActive ? buttonActiveColor : buttonInactiveColor}`,
            },
          }}
        >
          {buttonLabel}
        </PrimaryButton>
      </Box>
    </Grid>
  );
};

export default ActionCard;
