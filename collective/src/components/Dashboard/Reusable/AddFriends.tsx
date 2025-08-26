import { Box, Typography } from '@mui/material';
import FriendItem from './FriendItem';
import { Link } from 'react-router-dom';

const friends = [
  { name: 'Josh', imgSrc: '/us2.png' },
  { name: 'Christler', imgSrc: '/us3.png' },
  { name: 'Rise', imgSrc: '/us6.png' },
];
const AddFriends = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1rem',
        marginBottom: '1rem',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        width: { md: '220px', lg: '280px' },
        display: 'grid',
        gridArea: `"main . right"
                           "friend friend friend"`,
        gridTemplateColumns: 'auto 1fr auto',
        gridTemplateRows: 'auto auto',
        gap: '0.5rem',
      }}
    >
      {/* Header */}

      <Typography
        variant="h6"
        sx={{
          fontWeight: 'bold',
          fontSize: { md: '14px', lg: '18px' },
          color: '#333',
          gridColumn: '1 / 2',
          alignSelf: 'center',
        }}
      >
        Add Friends
      </Typography>
      <Typography
        component={Link}
        to="#"
        sx={{
          fontSize: { md: '12px', lg: '14px' },
          color: 'var(--contrast)',
          textDecoration: 'underline',
          alignSelf: 'center',
          justifySelf: 'end',
        }}
      >
        See All
      </Typography>
      {/* Friend List */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          gridColumn: '1 / -1',
        }}
      >
        {friends.map((friend, index) => (
          <FriendItem
            key={`friend-item-${index}`}
            name={friend.name}
            imgSrc={friend.imgSrc}
          />
        ))}
      </Box>
    </Box>
  );
};

export default AddFriends;
