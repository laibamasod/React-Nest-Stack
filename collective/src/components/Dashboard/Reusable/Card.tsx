import { Avatar, Box, Typography } from '@mui/material';

const Card = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1rem 2rem',
        marginBottom: '1rem',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        width: { md: '220px', lg: '280px' },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
          textAlign: 'center',
          alignItems: 'center',
        }}
      >
        <Avatar
          alt="Remy Sharp"
          src="/placeholder.png"
          sx={{ width: 70, height: 70, borderRadius: '17px' }}
        />
        <Typography
          sx={{
            fontWeight: 'bold',
            color: 'black',
            marginTop: '0.3rem',
          }}
        >
          Ildiko Gasper
        </Typography>
        <Typography
          sx={{
            fontSize: '0.8rem',
            color: 'grey',
          }}
        >
          @gasper
        </Typography>
      </Box>
    </Box>
  );
};

export default Card;
