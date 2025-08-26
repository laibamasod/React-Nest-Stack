import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  Table,
  TableCell,
  TableRow,
} from '@mui/material';
import SecondaryButton from '../../Reusable/formElements/SecondaryButton';

const PaymentMethod = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Box pr={1}>
      {/* Section Header */}
      <Typography variant="body1" fontWeight="bold">
        Payment Method
        <Typography variant="body2">
          Manage billing information and view receipts
        </Typography>
      </Typography>

      {/* Card Details Section */}
      <Table
        aria-label="payment method table"
        sx={{
          my: 2,
          '& .MuiTableCell-root': {
            color: 'black',
            cursor: 'pointer',
            borderBottom: 'none',
            p: { xs: 0.2, sm: 1.2, md: 1.4 },
            fontSize: isMobile ? '0.65rem' : '0.875rem',
          },
        }}
      >
        <TableRow>
          {/* Visa Logo */}
          <TableCell>
            <Box
              component="img"
              src="/visa.png"
              alt="Visa"
              sx={{
                width: isMobile ? '50px' : '85px',
                height: isMobile ? '30px' : '55px',
                border: '1px solid #CBCBD9',
                padding: isMobile ? '5px' : '10px',
                borderRadius: '6px',
                objectFit: 'contain',
                backgroundColor: 'white',
              }}
            />
          </TableCell>
          {/* Card Info */}
          <TableCell>Visa ending in 2255</TableCell>
          {/* Remove Button */}
          <TableCell align="right">
            <SecondaryButton
              sx={{
                width: isMobile ? '70px' : '100px',
                p: 1.8,
              }}
            >
              Download
            </SecondaryButton>
          </TableCell>
        </TableRow>
      </Table>
    </Box>
  );
};

export default PaymentMethod;
