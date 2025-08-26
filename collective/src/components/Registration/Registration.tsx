import './styles/register.css';
import Banner from '../Reusable/Banner';
import Brief from '@mui/icons-material/BusinessCenter';
import Person from '@mui/icons-material/PermIdentity';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  Stack,
  Button,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import useAuth from '../../hooks/useAuth';
import { useEffect } from 'react';
const Registration = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  useEffect(() => {
    if (auth?.accessToken) {
      navigate('/feed', { replace: true });
    }
  }, [auth, navigate]);
  return (
    <Box display="flex" className="container">
      {/* Left Section - Blue Banner */}
      <Banner />

      {/* Right Section - Account Type Selection */}
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        className="content"
      >
        <Box className="content-wrapper">
          <Box
            display="flex"
            justifyContent="flex-end"
            mb={4}
            alignItems="center"
          >
            <Typography variant="body2" color="textSecondary">
              Already have an account?
            </Typography>
            <Button
              onClick={() => navigate('/login')}
              sx={{
                color: 'var(--contrast)',
                background: 'none',
                fontWeight: 'bold',
                marginTop: '1px',
              }}
              type="button"
            >
              Sign in
            </Button>
          </Box>

          <Box className="main-content">
            <Typography
              variant="h4"
              component="h1"
              gutterBottom
              className="black"
            >
              Join Us!
            </Typography>
            <Typography variant="body1" color="textSecondary" mb={4}>
              To begin this journey, tell us what type of account you'd be
              opening.
            </Typography>

            <Stack className="account-types">
              <Card
                className="card focused"
                onClick={() => navigate('/register')}
              >
                <CardActionArea>
                  <Box display="flex" alignItems="center" p={2}>
                    <Box className="icon-polygon-filled" mr={2}>
                      <Person className="icon" fontSize="large" />
                    </Box>
                    <CardContent className="card-content">
                      <Typography variant="h6" className="black">
                        Individual
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Personal account to manage all your activities.
                      </Typography>
                    </CardContent>
                    <SendIcon
                      sx={{ color: 'var(--contrast)', fontSize: 'medium' }}
                    />
                  </Box>
                </CardActionArea>
              </Card>

              <Card onClick={() => navigate('/register')} className="card">
                <CardActionArea>
                  <Box display="flex" alignItems="center" p={2}>
                    <Box className="icon-polygon" mr={2}>
                      <Brief
                        className="icon"
                        fontSize="large"
                        sx={{ color: 'var(--contrast)' }}
                      />
                    </Box>
                    <CardContent className="card-content">
                      <Typography variant="h6" component="h3" className="black">
                        Business
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        You own or belong to a company, this is for you.
                      </Typography>
                    </CardContent>
                    <SendIcon
                      sx={{ color: 'var(--contrast)', fontSize: 'medium' }}
                    />
                  </Box>
                </CardActionArea>
              </Card>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Registration;
