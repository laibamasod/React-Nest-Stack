import React, { useState } from 'react';
import {
  Typography,
  FormControlLabel,
  Checkbox,
  Box,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import NotificationItem from './NotificationItem';
import PrimaryButton from '../../Reusable/formElements/PrimaryButton';
import SecondaryButton from '../../Reusable/formElements/SecondaryButton';
import { checkboxData } from '../../../types/types';

const SettingNotifications = () => {
  const [weeklyNewsletter, setWeeklyNewsletter] = useState(false);
  const [accountSummary, setAccountSummary] = useState(true);

  const handleSwitchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setter(event.target.checked);
  };

  const handleCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setter(event.target.checked);
  };
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        maxWidth: '600px',
      }}
    >
      {/* Title */}
      <Typography variant={isMobile ? 'h6' : 'h5'} fontWeight="bold">
        Notifications
      </Typography>

      {/* Email Notifications Section */}
      <Box display="flex" flexDirection="column" gap={2}>
        <Typography variant="body1" fontWeight="bold" fontSize="1.11rem">
          Email Notifications
        </Typography>
      </Box>

      <Box>
        <NotificationItem
          title="Weekly Newsletter"
          subtitle="Get the latest news, updates, and more."
          isMobile={isMobile}
          checked={weeklyNewsletter}
          handleChange={handleSwitchChange}
        />
        <NotificationItem
          title="Account summary"
          subtitle="Get the latest news, updates, and more."
          isMobile={isMobile}
          checked={accountSummary}
          handleChange={handleSwitchChange}
        />
      </Box>
      {/* Website Notifications Section */}
      <Box>
        <Typography variant="body1" fontWeight="bold" fontSize="1.11rem" mb={1}>
          Website Notifications
        </Typography>
        {checkboxData.map((item) => (
          <FormControlLabel
            key={item.label}
            control={
              <Checkbox
                checked={item.checked}
                onChange={handleCheckboxChange}
                sx={{
                  '& .MuiSvgIcon-root': {
                    fontSize: '1.5rem',
                  },
                }}
              />
            }
            label={item.label}
            sx={{
              display: 'block',
              '& .MuiFormControlLabel-label': {
                fontSize: isMobile ? '0.8rem' : '1rem',
              },
            }}
          />
        ))}
      </Box>

      <Box display="flex" justifyContent="flex-start" gap={1}>
        <PrimaryButton
          sx={{
            height: isMobile ? '15px' : '40px',
            width: isMobile ? '130px' : '150px',
            fontSize: isMobile ? '0.6rem' : '0.8rem',
            p: 2,
          }}
        >
          Save changes
        </PrimaryButton>
        <SecondaryButton>Cancel</SecondaryButton>
      </Box>
    </Box>
  );
};

export default SettingNotifications;
