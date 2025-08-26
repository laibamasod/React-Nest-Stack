import { Avatar, Box, Typography } from '@mui/material';
import React from 'react';
interface ArticleProfileProps {
  author?: string;
  time?: string;
  createdAt?: string;
  authorPicture?: string;
  radius?: string;
  margin?: string;
}
const SettingsProfile: React.FC<ArticleProfileProps> = ({
  author,
  time,
  createdAt,
  authorPicture,
  radius,
  margin,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-start',
        marginLeft: margin ? margin : 4,
        flexDirection: 'row',
        textAlign: 'center',
        alignItems: 'center',
        gap: 1.5,
        my: 2.5,
      }}
    >
      <Avatar
        alt="Remy Sharp"
        src={authorPicture ? authorPicture : '/placeholder.png'}
        sx={{
          width: 55,
          height: 55,
          borderRadius: radius ? radius : '14px',
        }}
      />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <Typography
          sx={{
            fontWeight: 'bold',
            color: 'black',
            marginTop: '0.3rem',
          }}
        >
          {author ? author : 'Ildiko Gasper'}
        </Typography>
        <Typography
          sx={{
            fontSize: '0.8rem',
            color: 'grey',
          }}
        >
          {time && createdAt
            ? `${time} read - ${new Date(createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
            : '@gasper'}
        </Typography>
      </Box>
    </Box>
  );
};

export default SettingsProfile;
