import {
  Box,
  Typography,
  Avatar,
  TextField,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ChatListProps } from '../../../types/types';
import { chats } from '../../../data/chats';

const ChatList = ({ onChatSelect }: ChatListProps) => {
  const handleChatClick = (chatId: number) => {
    onChatSelect(chatId);
  };
  return (
    <Box
      sx={{
        backgroundColor: '#EEF4FD',
        boxShadow: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          borderBottom: '1px solid #ddd',
        }}
      >
        <Typography variant="customBold">Chats</Typography>
      </Box>

      {/* Search */}
      <Box sx={{ px: 1, py: 1 }}>
        <TextField
          placeholder="Search"
          variant="outlined"
          fullWidth
          size="small"
          slotProps={{
            htmlInput: {
              maxLength: 30,
            },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{ color: '#a0a0a0', width: 20, height: 20 }}
                  />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 6,
              backgroundColor: '#fff',
            },
          }}
        />
      </Box>
      {/* Chat List */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          backgroundColor: '#EEF4FD',
          '&::-webkit-scrollbar': {
            width: '5px',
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
        {chats.map((chat, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: 1.5,
              py: 1,
              borderBottom: '1px solid #f0f0f0',
              cursor: 'pointer',
              backgroundColor: index === 1 ? '#fff' : '',
              '&:hover': { backgroundColor: '#fff' },
            }}
            onClick={() => handleChatClick(chat.id)}
          >
            <Avatar src={chat.avatar} sx={{ width: 32, height: 32, mr: 1.5 }} />
            <Box sx={{ flexGrow: 1, pr: 1 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: 'bold', lineHeight: 1.2, color: 'black' }}
              >
                {chat.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#777',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  maxWidth: { xs: '150px', md: '200px' },
                  lineHeight: 1.2,
                  display: 'block',
                }}
              >
                {chat.message}
              </Typography>
            </Box>
            <Typography
              variant="caption"
              sx={{ color: '#aaa', fontWeight: 'normal', fontSize: '0.7rem' }}
            >
              {chat.time}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ChatList;
