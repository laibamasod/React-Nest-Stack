import React from 'react';
import { Theme } from '@mui/material/styles';
import {
  Popover,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  useMediaQuery,
  Dialog,
  DialogContent,
  Box,
  DialogTitle,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { notifications } from '../../../data/notifications';
import { NotificationsProps } from '../../../types/types';

const Notifications: React.FC<NotificationsProps> = ({
  open,
  id,
  anchorElNotf,
  setAnchorElNotf,
}) => {
  const isMdUp = useMediaQuery((theme: Theme) => theme.breakpoints.up('md'));
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('md')
  );
  const handleClose = () => {
    setAnchorElNotf(null);
  };
  if (isMdUp) {
    return (
      <>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorElNotf}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          sx={{ mt: 2 }}
        >
          <Box padding="0.4rem">
            <List>
              {notifications.map((notification, index) => (
                <ListItem
                  key={notification.id}
                  alignItems="flex-start"
                  divider={index !== notifications.length - 1}
                  sx={{
                    cursor: 'pointer',
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      src={notification.avatar}
                      alt="Notification Avatar"
                      sx={{
                        width: 45,
                        height: 45,
                      }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        sx={{
                          color: 'black',
                          maxWidth: '450px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {notification.title}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption">
                        {notification.time}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        </Popover>
      </>
    );
  }
  if (isSmDown) {
    // Full-screen Dialog for small screens (xs, sm)
    return (
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        fullScreen
        hideBackdrop
        sx={{
          position: 'absolute',
          top: '75px',
          '& .MuiDialog-paper': {
            margin: 0,
            width: '100%',
            height: '100%',
            borderRadius: '0',
          },
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          Notifications
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <List>
            {notifications.map((notification, index) => (
              <ListItem
                key={notification.id}
                alignItems="flex-start"
                divider={index !== notifications.length - 1}
                sx={{ cursor: 'pointer' }}
              >
                <ListItemAvatar>
                  <Avatar
                    src={notification.avatar}
                    alt="Notification Avatar"
                    sx={{ width: 50, height: 50 }}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        color: 'black',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {notification.title}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption">
                      {notification.time}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>
      </Dialog>
    );
  }
};

export default Notifications;
