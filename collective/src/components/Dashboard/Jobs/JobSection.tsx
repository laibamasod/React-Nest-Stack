import { Box, Typography } from '@mui/material';
import { JobProps } from '../../../types/types';

const JobSection: React.FC<JobProps> = ({ jobsData }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '2rem 2rem',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        marginBottom: '1rem',
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'black' }}>
        Find jobs the easy way
      </Typography>
      <Typography
        variant="subtitle2"
        sx={{ color: 'grey', marginBottom: '1.5rem' }}
      >
        Broaden your job search with curated collections
      </Typography>
      {jobsData.map((job) => (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #eee',
            ':last-child': { borderBottom: 'none' },
            width: '100%',
            height: '100%',
            cursor: 'pointer',
          }}
        >
          <img
            src={job.image}
            alt={`${job.title} logo`}
            style={{
              width: '65px',
              height: '65px',
              marginRight: '1rem',
              borderRadius: '2px',
            }}
          />
          <Box>
            <Typography
              variant="body1"
              sx={{
                fontWeight: 'bold',
                color: 'var(--contrast)',
                fontSize: { xs: '14px', lg: '18px' },
              }}
            >
              {job.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'gray',
                fontWeight: 'bold',
                fontSize: { xs: '12px', lg: '14px' },
              }}
            >
              {job.company}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'gray', fontSize: { xs: '10px', lg: '13px' } }}
            >
              {job.location} | {job.pay}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default JobSection;
