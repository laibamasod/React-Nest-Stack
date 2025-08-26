import { Box, Avatar, TextField, IconButton } from '@mui/material';
import InsertPhotoOutlinedIcon from '@mui/icons-material/InsertPhotoOutlined';
import InsertInvitationOutlinedIcon from '@mui/icons-material/InsertInvitationOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';

const StatusUpdate = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1.1rem 2rem',
        marginBottom: '1.1rem',
        margin: '1.1rem 0',
        boxSizing: 'border-box',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        width: '100%',
        height: '100%',
      }}
    >
      {/* Avatar and TextField in the same row */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '0.5rem',
          marginTop: '0.5rem',
          width: '100%',
        }}
      >
        <Avatar
          alt={'Lidiko Gasper'}
          src="placeholder.png"
          sx={{
            flex: '0 0 auto',
            width: { xs: 40, md: 50 },
            height: { xs: 40, md: 50 },
            marginRight: '0.5rem',
          }}
        />

        <TextField
          variant="outlined"
          placeholder="What's on your mind?"
          sx={{
            flex: '1',
            '& .MuiOutlinedInput-root': {
              borderRadius: '30px',
            },
            input: {
              height: '1.1rem',
              paddingLeft: '1.1.1rem',
              fontSize: { xs: '1.1rem', sm: '0.8rem' },
              maxWidth: '100%',
            },
          }}
        />
      </Box>

      {/* Icons */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'center',
          alignItems: 'center',
          gap: { xs: '0rem', sm: '2rem', lg: '4rem' },
        }}
      >
        <IconButton
          sx={{
            fontSize: { xs: '1.1rem', sm: '0.8rem' },
            color: 'var(--contrast)',
            '&:hover': {
              background: 'none',
            },
          }}
        >
          <InsertPhotoOutlinedIcon
            sx={{
              marginRight: '0.3rem',
              width: { xs: '1.5rem', sm: '1.2rem' },
            }}
          />
          Media
        </IconButton>
        <IconButton
          sx={{
            fontSize: { xs: '1.1rem', sm: '0.8rem' },
            color: 'var(--contrast)',
            '&:hover': {
              background: 'none',
            },
          }}
        >
          <InsertInvitationOutlinedIcon
            sx={{
              marginRight: '0.3rem',
              width: { xs: '1.5rem', sm: '1.2rem' },
            }}
          />
          Events
        </IconButton>
        <IconButton
          sx={{
            fontSize: { xs: '1.1rem', sm: '0.8rem' },
            color: 'var(--contrast)',
            '&:hover': {
              background: 'none',
            },
          }}
        >
          <ArticleOutlinedIcon
            sx={{
              marginRight: '0.3rem',
              width: { xs: '1.5rem', sm: '1.2rem' },
            }}
          />
          Write Article
        </IconButton>
      </Box>
    </Box>
  );
};

export default StatusUpdate;
