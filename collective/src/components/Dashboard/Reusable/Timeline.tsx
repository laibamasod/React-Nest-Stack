import { Box, Typography, Divider, Avatar } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import { TimelineProps } from '../../../types/types';

const Timeline: React.FC<TimelineProps> = ({ postsData }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1rem 1rem',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        marginBottom: '1rem',
      }}
    >
      {postsData.map((post, index) => (
        <Box
          key={index}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '1rem 1rem',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          {/* Header Section */}
          <Box
            display="flex"
            flexDirection="row"
            marginBottom="1rem"
            gap="1rem"
            alignItems="center"
          >
            <Avatar
              src={post.avatar}
              sx={{
                width: { xs: 40, lg: 50 },
                height: { xs: 40, lg: 50 },
                borderRadius: '0px',
                border: '1px solid black',
              }}
            />
            <Box display="flex" flexDirection="column" sx={{ color: 'black' }}>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 'bold',
                  fontSize: { xs: '1rem', lg: '1.2rem' },
                }}
              >
                {post.name}
              </Typography>
              <Box display="flex" flexDirection="row" alignItems="center">
                <Typography sx={{ fontSize: { xs: '0.7rem', lg: '0.9rem' } }}>
                  {post.time}.
                </Typography>
                <PublicIcon
                  sx={{
                    marginLeft: '0.1rem',
                    fontSize: { xs: '0.8rem', lg: '1rem' },
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Content Section */}
          <Box
            marginBottom="1rem"
            paddingRight="1rem"
            sx={{
              width: '90%',
            }}
          >
            <Typography
              fontFamily="Poppins"
              sx={{ fontSize: { xs: '16px', lg: '18px' } }}
              color="black"
            >
              {post.content}
            </Typography>
          </Box>

          {/* Image Section */}
          <Box
            sx={{
              width: '90%',
              height: '90%',
              maxWidth: '100%',
              maxHeight: '80%',
              overflow: 'hidden',
              marginBottom: '2rem',
              boxShadow: '2px 4px 4px rgba(0, 0, 0, 0.05)',
            }}
          >
            <img
              src={post.image}
              alt="timeline"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Box>

          <Divider />
        </Box>
      ))}
    </Box>
  );
};

export default Timeline;
