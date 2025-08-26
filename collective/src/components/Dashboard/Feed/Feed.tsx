import { Box } from '@mui/material';
import Items from '../Reusable/Items';
import Card from '../Reusable/Card';
import AddFriends from '../Reusable/AddFriends';
import Contributors from '../Reusable/Contributors';
import StorySection from '../Reusable/StorySection';
import StatusUpdate from './StatusUpdate';
import Timeline from '../Reusable/Timeline';
import { postsData } from '../../../data/posts';
import contactsData from '../../../data/contacts';

const Feed = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#EEF4FD',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      {/* Feed */}
      <Box
        sx={{
          marginTop: '2rem',
          display: 'flex',
          justifyContent: 'center',
          alignItems: { xs: 'center', md: 'flex-start' },
          flexDirection: 'row',
          width: '100%',
        }}
      >
        {/* Left Sidebar */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            flexShrink: 0,
            width: 'auto',
          }}
        >
          <Card />
          <AddFriends />
          <Contributors />
        </Box>

        {/* Center */}
        <Box
          sx={{
            alignItems: 'center',
            maxWidth: { xs: '100%', md: '50%', lg: '50%' },
            justifyContent: 'center',
            display: 'flex',
            flexDirection: 'column',
            px: { xs: '1rem' },
          }}
        >
          <StorySection />
          <StatusUpdate />
          <Timeline postsData={postsData} />
        </Box>

        {/* Right Sidebar */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            flexShrink: 0,
            width: 'auto',
          }}
        >
          <Items itemData={contactsData} />
        </Box>
      </Box>
    </Box>
  );
};

export default Feed;
