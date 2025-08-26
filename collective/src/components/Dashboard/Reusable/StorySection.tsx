import { Box, Avatar, Typography, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { stories } from '../../../data/story';

const CreateStoryCard = () => {
  return (
    <Box
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'pointer',
        backgroundImage: `url(/placeholder.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        overflowX: 'auto',
        minWidth: '130px',
        minHeight: '250px',
        maxWidth: '130px',
        maxHeight: '250px',
        flexShrink: 0,
      }}
    >
      {/* Bottom Half: White Background */}
      <Box
        sx={{
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '25%',
          textAlign: 'center',
          padding: '12px',
        }}
      >
        {/* Add Button */}
        <IconButton
          sx={{
            backgroundColor: 'var(--contrast)',
            color: 'white',
            width: 25,
            height: 25,
            marginBottom: '0.5rem',
            '&:hover': {
              backgroundColor: '#145dbf',
            },
          }}
        >
          <AddIcon sx={{ fontSize: '1rem' }} />
        </IconButton>
        {/* Create Story Text */}
        <Typography
          variant="body1"
          sx={{
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#333',
            fontSize: '0.8rem',
          }}
        >
          Create Story
        </Typography>
      </Box>
    </Box>
  );
};

const StoryCard = (story: {
  id: number;
  name: string;
  image: string;
  avatar: string;
}) => {
  return (
    <Box
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'pointer',
        backgroundImage: `url(${story.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        overflowX: 'auto',
        minWidth: '130px',
        minHeight: '250px',
        maxWidth: '130px',
        maxHeight: '250px',
        flexShrink: 0,
      }}
    >
      {/* Small avatar */}
      <Avatar
        src={story.avatar}
        alt={story.name}
        sx={{
          border: '2px solid white',
          position: 'absolute',
          top: 8,
          left: 8,
        }}
      />
      {/* Name Overlay */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          color: 'white',
          textAlign: 'center',
          padding: '12px',
        }}
      >
        <Typography variant="body2" sx={{ fontSize: '1rem' }}>
          {story.name}
        </Typography>
      </Box>
    </Box>
  );
};

const StorySection = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1,
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'flex-start',
        overflowX: 'auto',
        borderRadius: '1rem',
        '&::-webkit-scrollbar': {
          height: '6px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#ccc',
          borderRadius: '3px',
        },
      }}
    >
      {/* Create Story Card displayed separately */}
      <CreateStoryCard />
      {/* Other Stories */}
      {stories.slice(1).map((story) => (
        <StoryCard key={story.id} {...story} />
      ))}
    </Box>
  );
};

export default StorySection;
