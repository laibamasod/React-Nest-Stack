import {
  Box,
  Typography,
  Avatar,
  TextField,
  IconButton,
  InputAdornment,
} from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import MicIcon from '@mui/icons-material/Mic';
import CallIcon from '@mui/icons-material/Call';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { MessageFeedProps } from '../../../types/types';
import { messages } from '../../../data/message';

const MessageFeed = ({
  handleBack,
  isMobile,
  selectedChat,
}: MessageFeedProps) => {
  return (
    <Box
      sx={{
        backgroundColor: '#EEF4FD',
        boxShadow: 1,
        height: isMobile ? '100vh' : 'calc(100vh - 75px)',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '100%',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          py: 1.45,
          px: 2.5,
          borderBottom: '1px solid #ddd',
        }}
      >
        {isMobile && selectedChat && (
          <IconButton onClick={handleBack} sx={{ marginRight: 1 }}>
            <ArrowBackIcon sx={{ width: 20, height: 20 }} />
          </IconButton>
        )}
        <Avatar
          src="https://mui.com/static/images/avatar/2.jpg"
          alt="Eleanor Pena"
          sx={{ marginRight: 1.2, width: 32, height: 32 }}
        />
        <Typography
          variant="body1"
          sx={{ fontWeight: 'bold', color: '#333', fontSize: '15px' }}
        >
          Eleanor Pena
        </Typography>
        <Box sx={{ flexGrow: 1 }} />

        {/* Call and Video Call Icons */}
        <IconButton>
          <CallIcon sx={{ width: 25, height: 25 }} />
        </IconButton>
        <IconButton sx={{ mx: 2 }}>
          <VideoCallIcon sx={{ width: 25, height: 25 }} />
        </IconButton>
      </Box>

      {/* message Area */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column-reverse',
          backgroundColor: '#fff',
          p: 2,
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1', // Light gray track
            borderRadius: '10px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#c1c1c1', // Gray thumb
            borderRadius: '10px',
            '&:hover': {
              backgroundColor: '#a0a0a0', // Darker gray on hover
            },
          },
        }}
      >
        {messages.map((message, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              justifyContent:
                message.type === 'sent' ? 'flex-end' : 'flex-start',
              mb: 1.1,
            }}
          >
            <Box
              sx={{
                backgroundColor:
                  message.type === 'sent' ? 'var(--contrast)' : '#EEF4FD',
                color: message.type === 'sent' ? '#ffffff' : '#000000',
                padding: '8px 12px',
                borderRadius: 2,
                maxWidth: '70%',
                boxShadow: 1,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  wordBreak: 'break-word',
                }}
              >
                {message.message}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  textAlign: 'right',
                  marginTop: '4px',
                  color: message.type === 'sent' ? '#DCEEFF' : '#888888',
                }}
              >
                {message.time}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
      {/* Reply Section */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          p: 1,
          borderTop: '1px solid #ddd',
          backgroundColor: '#EEF4FD',
          position: 'sticky',
          bottom: 0,
        }}
      >
        {/* Upload File Button */}
        <IconButton>
          <AttachFileIcon sx={{ width: 25, height: 25 }} />
        </IconButton>

        {/* Text Input with Emoji Icon */}
        <TextField
          placeholder="Reply"
          multiline
          maxRows={5}
          size="medium"
          sx={{
            width: '90%',
            '& textarea': {
              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#f1f1f1', // Light gray track
                borderRadius: '10px',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#c1c1c1', // Gray thumb
                borderRadius: '10px',
                '&:hover': {
                  backgroundColor: '#a0a0a0', // Darker gray on hover
                },
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <EmojiEmotionsIcon sx={{ width: 25, height: 25 }} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: 10,
                backgroundColor: '#fff',
              },
            },
          }}
        />

        {/* Voice Recorder Button */}
        <IconButton>
          <MicIcon sx={{ width: 30, height: 30 }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default MessageFeed;
