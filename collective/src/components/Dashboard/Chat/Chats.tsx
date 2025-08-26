import { Box, useMediaQuery, Theme } from '@mui/material';
import { useState } from 'react';
import SideNav from '../../Reusable/SideNav';
import ChatList from './ChatList';
import MessageFeed from './MessageFeed';
const Chats = () => {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [sideNavOpen, setSideNavOpen] = useState(false);
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('md')
  );
  const toggleSideNav = () => {
    setSideNavOpen((prev) => !prev);
  };

  const handleBack = () => {
    setSelectedChat(null);
  };
  return (
    <Box
      sx={{
        backgroundColor: '#EEF4FD',
        flexDirection: 'row',
        overflowX: 'hidden',
        height: isMobile ? '100vh' : 'calc(100vh - 75px)',
        display: 'flex',
        paddingRight: isMobile ? '5px' : '15px',
      }}
    >
      {/* SideNav Section */}
      <Box
        sx={{
          transition: 'width 0.3s ease-in-out',
          width: isMobile ? '80px' : sideNavOpen ? '240px' : '80px',
        }}
      >
        <SideNav open={sideNavOpen} toggleDrawer={toggleSideNav} />
      </Box>
      {/* ChatList Section */}
      <Box
        sx={{
          width: isMobile ? '100%' : 450,
          display: isMobile && selectedChat ? 'none' : 'block',
        }}
      >
        <ChatList onChatSelect={setSelectedChat} />
      </Box>
      <Box
        sx={{
          flexGrow: 1,
          display: selectedChat || !isMobile ? 'block' : 'none',
        }}
      >
        {selectedChat ? (
          <MessageFeed
            selectedChat={selectedChat}
            handleBack={handleBack}
            isMobile={isMobile}
          />
        ) : null}
      </Box>
    </Box>
  );
};

export default Chats;
