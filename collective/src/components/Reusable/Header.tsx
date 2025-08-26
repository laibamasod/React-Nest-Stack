import * as React from 'react';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Avatar,
  Button,
  Tooltip,
  MenuItem,
} from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import logo from '/Logo-Black-Large.png';
import { Link, useNavigate } from 'react-router-dom';
import Notifications from '../Dashboard/Notifications/Notifications';
import useLogout from '../../hooks/useLogout';
const defaultPages = [
  'feed',
  'chats',
  'jobs',
  'events',
  'articles',
  'people',
  'notifications',
];
const defaultSettings = ['Settings', 'Logout'];

type HeaderProps = {
  activePage?: string;
};

function Header({ activePage = 'feed' }: HeaderProps) {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
    null
  );
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  );
  const [anchorElNotf, setAnchorElNotf] = React.useState<null | HTMLElement>(
    null
  );
  const navigate = useNavigate();
  const logout = useLogout();
  const handleLogout = async () => {
    await logout();
    navigate('/'); // Redirect to login page
  };

  const open = Boolean(anchorElNotf);
  const id = open ? 'simple-popover' : undefined;

  const pages = React.useMemo(
    () =>
      defaultPages.includes(activePage)
        ? defaultPages
        : [...defaultPages, activePage],
    [activePage]
  );
  const settings = React.useMemo(
    () => defaultSettings.filter((setting) => setting !== activePage),
    [activePage]
  );

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleNotfClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNotf((prev) => (prev ? null : event.currentTarget));
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: 'var(--background)',
        color: '#151B32',
        zIndex: 1400,
        width: 'auto',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* Logo for large screens */}
          <Box
            component="a"
            href="#"
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              mr: 1,
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <img src={logo} alt="Logo" style={{ objectFit: 'contain' }} />
          </Box>

          {/* Mobile Menu Button */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' }, zIndex: 1500 }}
            >
              {pages
                .filter((page) => page !== activePage)
                .map((page) => {
                  const linkProps =
                    page === 'notifications'
                      ? { open, id, anchorElNotf, setAnchorElNotf }
                      : {}; // No additional props for other pages

                  const onClickHandler =
                    page === 'notifications'
                      ? handleNotfClick // Trigger handleNotfClick for "Notifications"
                      : handleCloseNavMenu;
                  return (
                    <MenuItem
                      key={page}
                      onClick={onClickHandler}
                      component={Link}
                      to={`/${page.toLowerCase()}`}
                      {...linkProps}
                    >
                      <Typography
                        sx={{
                          textAlign: 'center',
                          color: '#151B32',
                          textTransform: 'capitalize',
                          '&:hover': {
                            color: 'var(--contrast)',
                          },
                        }}
                      >
                        {page}
                      </Typography>
                    </MenuItem>
                  );
                })}
            </Menu>
          </Box>

          {/* Active Page for small screens */}
          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              alignItems: 'center',
              justifyContent: 'flex-start',
              textAlign: 'center',
              alignSelf: 'center',
            }}
          >
            <Typography
              sx={{
                textTransform: 'capitalize',
                color: '#151B32',
                fontWeight: 'bold',
              }}
            >
              {activePage}
            </Typography>
          </Box>

          {/* Pages */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'flex-end',
            }}
          >
            {pages.map((page) => {
              const linkProps =
                page === 'notifications'
                  ? { open, id, anchorElNotf, setAnchorElNotf }
                  : {}; // No additional props for other pages

              const onClickHandler =
                page === 'notifications'
                  ? handleNotfClick // Trigger handleNotfClick for "Notifications"
                  : handleCloseNavMenu;
              return (
                <Button
                  key={page}
                  onClick={onClickHandler}
                  component={Link}
                  to={page === 'notifications' ? '#' : `/${page.toLowerCase()}`}
                  sx={{
                    my: 1,
                    mx: 1,
                    display: 'block',
                    textTransform: 'capitalize',
                    color: activePage === page ? 'var(--contrast)' : '#151B32',
                    fontWeight: 'bold',
                    '&:hover': {
                      color: 'var(--contrast)',
                      background: 'none',
                    },
                  }}
                  {...linkProps}
                >
                  {page}
                </Button>
              );
            })}
          </Box>

          {/* User Settings */}
          <Box
            sx={{
              flexGrow: 0,
              marginLeft: '2rem',
            }}
          >
            <Tooltip title="Open settings">
              <IconButton
                onClick={handleOpenUserMenu}
                sx={{
                  p: 2,
                  '&:hover': {
                    background: 'none',
                  },
                }}
              >
                <Avatar
                  alt="Remy Sharp"
                  src="/placeholder.png"
                  sx={{
                    borderRadius: 3,
                  }}
                />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '45px', zIndex: 1500 }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem
                  key={setting}
                  onClick={() =>
                    setting === 'Logout'
                      ? handleLogout()
                      : handleCloseUserMenu()
                  }
                >
                  <Link
                    to={`/${setting.toLowerCase()}`}
                    style={{
                      textDecoration: 'none',
                      color: 'inherit',
                      width: '100%',
                      display: 'block',
                    }}
                  >
                    <Typography sx={{ textAlign: 'center' }}>
                      {setting}
                    </Typography>
                  </Link>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
      <Notifications
        open={open}
        id={id}
        anchorElNotf={anchorElNotf}
        setAnchorElNotf={setAnchorElNotf}
      />
    </AppBar>
  );
}
export default Header;
