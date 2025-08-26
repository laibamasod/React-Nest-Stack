import { Box } from '@mui/material';
import Items from '../Reusable/Items';
import AddFriends from '../Reusable/AddFriends';
import Contributors from '../Reusable/Contributors';
import contactsData from '../../../data/contacts';
import StorySection from '../Reusable/StorySection';
import StatusUpdate from '../Feed/StatusUpdate';
import Timeline from '../Reusable/Timeline';
import eventsData from '../../../data/events';
import plannersData from '../../../data/eventPlanners';
import { eventPosts } from '../../../data/eventPosts';
const Events = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#EEF4FD',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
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
          <AddFriends />
          <Contributors />
          <Box sx={{ marginTop: '1rem' }}>
            <Items itemData={plannersData} />
          </Box>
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
          <Timeline postsData={eventPosts} />
        </Box>

        {/* Right Sidebar */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            flexShrink: 0,
            width: 'auto',
          }}
        >
          <Box sx={{ marginBottom: '1rem' }}>
            <Items itemData={contactsData} />
          </Box>
          <Box sx={{ marginBottom: '1rem' }}>
            <Items itemData={eventsData} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Events;
