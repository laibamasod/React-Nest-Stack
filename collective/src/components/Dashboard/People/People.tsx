import { Box, Grid } from '@mui/material';
import { useState } from 'react';
import ActionCard from '../Reusable/ActionCard';
import { peoples } from '../../../data/people';

const People = () => {
  // Define type for the "followed" state
  const [followed, setFollowed] = useState<{ [key: string]: boolean }>(() => {
    const initialFollowed: { [key: string]: boolean } = {};
    peoples.forEach((person) => {
      initialFollowed[person.id] = false; // Set default follow status to false (not followed)
    });
    return initialFollowed;
  });

  // Toggle follow/unfollow
  const handleFollowToggle = (id: string) => {
    setFollowed((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  return (
    <div>
      {/* Peoples Grid/List View */}
      <Box
        sx={{
          width: '100%',
          maxWidth: '1500px',
          display: 'flex',
          margin: '3rem auto',
        }}
      >
        <Grid
          container
          columns={{ xl: 20 }}
          gap={4}
          justifyContent="center"
          width="100%"
        >
          {peoples.map((person) => (
            <ActionCard
              imgSrc={person.img}
              title={person.name}
              subTitle={`${person.post} | ${person.company}`}
              onButtonClick={() => handleFollowToggle(person.id)}
              buttonLabel={followed[person.id] ? 'Unfollow' : 'Follow'}
              isButtonActive={followed[person.id]}
              buttonActiveColor="red"
              buttonInactiveColor="var(--contrast)"
            />
          ))}
        </Grid>
      </Box>
    </div>
  );
};

export default People;
