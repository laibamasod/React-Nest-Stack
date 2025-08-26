import {
  Box,
  Typography,
  TableContainer,
  useTheme,
  useMediaQuery,
  Grid,
} from '@mui/material';
import PaymentMethod from './PaymentMethod';
import Subscription from './Subscription';
import PaymentTable from './PaymentTable';

export default function Billing() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Box
      display="flex"
      sx={{
        flexDirection: 'column',
        gap: 5,
        maxWidth: '800px',
      }}
    >
      {/* Title */}
      <Typography variant={isMobile ? 'h6' : 'h5'} fontWeight="bold">
        Billing
      </Typography>
      <Grid container>
        {/* Table Component */}
        <Grid item xs={12} md={7}>
          <TableContainer
            sx={{
              width: 'auto',
              flexGrow: 1,
            }}
          >
            <Typography variant="body1" fontWeight="bold" sx={{ mb: 3 }}>
              Order History
              <Typography variant="body2">
                Manage billing information and view receipts
              </Typography>
            </Typography>
            <PaymentTable />
            <PaymentMethod />
          </TableContainer>
        </Grid>
        <Grid item xs={12} md={4.5} lg={3.5} pr={1}>
          <Subscription />
        </Grid>
      </Grid>
    </Box>
  );
}
