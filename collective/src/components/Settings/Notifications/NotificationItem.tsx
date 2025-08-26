import { Box, Typography } from '@mui/material';
import { NotificationItemProps } from '../../../types/types';
import ToggleSwitch from '../../Reusable/formElements/Switch';

const NotificationItem: React.FC<NotificationItemProps> = ({
  title,
  subtitle,
  isMobile,
  checked,
  handleChange,
}) => {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center">
      <Box>
        <Typography
          variant={isMobile ? 'body2' : 'body1'}
          fontWeight="bold"
          mb={0.5}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          color="textSecondary"
          fontSize={isMobile ? '0.675rem' : '0.875rem'}
        >
          {subtitle}
        </Typography>
      </Box>
      <ToggleSwitch checked={checked} handleChange={handleChange} />
    </Box>
  );
};
export default NotificationItem;
