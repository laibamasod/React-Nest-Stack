import { Box } from '@mui/material';
import AddFriends from '../Reusable/AddFriends';
import Contributors from '../Reusable/Contributors';
import StorySection from '../Reusable/StorySection';
import StatusUpdate from '../Feed/StatusUpdate';
import Items from '../Reusable/Items';
import contactsData from '../../../data/contacts';
import companyData from '../../../data/company';
import { jobs } from '../../../data/job';
import JobSection from './JobSection';

const Jobs = () => {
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
          <JobSection jobsData={jobs} />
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
            <Items itemData={companyData} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Jobs;
