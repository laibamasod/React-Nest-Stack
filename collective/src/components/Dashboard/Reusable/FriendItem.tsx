import { Box, IconButton, Typography } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import AddIcon from '@mui/icons-material/Add';

interface Friend {
  name: string;
  imgSrc: string;
}

const FriendItem: React.FC<Friend> = ({ name, imgSrc }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        width: '60px',
        textAlign: 'center',
        cursor: 'pointer',
      }}
    >
      <Avatar alt={name} src={imgSrc} />
      <Typography
        sx={{ marginBottom: '1rem', fontSize: { md: '12px', lg: '14px' } }}
      >
        {name}
      </Typography>
      <IconButton
        sx={{
          backgroundColor: 'var(--contrast)',
          color: 'white',
          borderRadius: '15px',
          width: { md: 25, lg: 30 },
          height: { md: 25, lg: 30 },
          '&:hover': {
            backgroundColor: '#145dbf',
          },
        }}
      >
        <AddIcon sx={{ fontSize: { md: '1.1rem', lg: '1.2rem' } }} />
      </IconButton>
    </Box>
  );
};

export default FriendItem;
