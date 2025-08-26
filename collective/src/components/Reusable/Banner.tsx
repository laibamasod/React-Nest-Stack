import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Backdrop } from '@mui/material';
import logo from '/Logo-White-Large.png';
import circle from '/circle.png';
import bgImage from '/bg.jpg';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';

const Banner = () => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  return (
    <Box
      sx={{
        display: isDesktop ? 'block' : 'none',
        width: '50%',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top',
        backgroundBlendMode: 'multiply',
        padding: '4rem',
        color: 'background.default',
        position: 'relative',
        boxShadow: '3px 0 10px rgba(0, 0, 0, 0.3)',
        minHeight: '100vh',
        overflowY: 'hidden',
      }}
    >
      <Backdrop
        open
        sx={{
          position: 'absolute',
          backgroundColor: 'var(--contrast)',
        }}
      />

      {/* Banner Content */}
      <Box
        sx={{
          maxWidth: '28rem',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          marginLeft: '1em',
          gap: '4rem',
          position: 'absolute',
          zIndex: 2,
        }}
      >
        {/* Logo */}
        <Box
          component="img"
          src={logo}
          sx={{
            width: 'auto',
            height: 'auto',
          }}
        />

        {/* Text Content */}
        <Box
          sx={{
            padding: '1em 0 0 1em',
            width: '100%',
            textAlign: 'start',
          }}
        >
          <Box sx={{ marginBottom: '10rem' }}>
            {/* Quote */}
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.2rem',
                margin: '3rem 0',
                lineHeight: '2em',
                position: 'relative',
                '&::before': {
                  content: '"❝"',
                  fontSize: '2.5rem',
                  fontFamily: 'Gayathri',
                  color: '#00DAF7',
                  position: 'absolute',
                  left: '-1rem',
                  top: '-1rem',
                },
              }}
            >
              The passage experienced a surge in popularity during the 1960s
              when Letraset used it on their dry-transfer sheets, and again
              during the 90s as desktop publishers bundled the text with their
              software.
            </Typography>

            {/* Author */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                }}
              >
                Vincent Obi
              </Typography>
              <CheckCircleIcon
                sx={{
                  color: 'white',
                  fontSize: '1rem',
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Arrow Icon */}
      <Box
        sx={{
          position: 'absolute',
          marginLeft: '18rem',
          marginTop: '25rem',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <KeyboardArrowRightIcon
          sx={{
            transform: 'rotate(45deg)',
            color: 'white',
            fontSize: 150,
          }}
        />
      </Box>

      {/* Circle Image */}
      <Box
        component="img"
        src={circle}
        sx={{
          zIndex: 2,
          position: 'absolute',
          bottom: 0,
          left: '-1vh',
        }}
      />
    </Box>
  );
};

export default Banner;
