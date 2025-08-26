import { Box, Typography } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

const Contributors = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1rem',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        width: { md: '220px', lg: '280px' },
      }}
    >
      {/* Header */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 'bold',
          marginBottom: '0.5rem',
          fontSize: { md: '14px', lg: '18px' },
          color: '#333',
          textAlign: 'left',
        }}
      >
        Contributors
      </Typography>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        <AvatarGroup
          total={10}
          sx={{
            '& .MuiAvatar-root': {
              backgroundColor: 'var(--contrast)',
              cursor: 'pointer',
            },
          }}
        >
          <Avatar alt="Remy Sharp" src="/1.png" />
          <Avatar alt="Travis Howard" src="/2.png" />
          <Avatar alt="Agnes Walker" src="/3.png" />
          <Avatar alt="Trevor Henderson" src="/4.png" />
        </AvatarGroup>
      </Box>
    </Box>
  );
};

export default Contributors;
