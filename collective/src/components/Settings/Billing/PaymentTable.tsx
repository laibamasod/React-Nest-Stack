import {
  Box,
  Link,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { rows } from '../../../data/bill';
import SecondaryButton from '../../Reusable/formElements/SecondaryButton';

const PaymentTable = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const handleDownload = (url: string) => {
    // Logic to trigger download
    console.log(url);
  };
  return (
    <Table
      aria-label="billing table"
      sx={{
        mb: 3,
        '& .MuiTableCell-root': {
          borderBottom: 'none',
          p: { xs: 0.6, sm: 1.2, md: 1.4 },
          verticalAlign: 'middle',
          fontSize: isMobile ? '0.65rem' : '0.875rem',
        },
      }}
    >
      <TableHead>
        <TableRow>
          <TableCell>Date</TableCell>
          <TableCell>Type</TableCell>
          <TableCell>Receipt</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow
            key={row.id}
            sx={{
              cursor: 'pointer',
              transition: 'box-shadow 0.1s ease-in-out',
              '&:hover': {
                boxShadow: 2,
              },
              '& .MuiTableCell-root': {
                color: 'black',
              },
            }}
          >
            <TableCell>{row.date}</TableCell>
            <TableCell>{row.type}</TableCell>
            <TableCell>
              <SecondaryButton
                onClick={() => handleDownload(row.receiptUrl)}
                sx={{
                  width: isMobile ? '70px' : '100px',
                  p: 1.8,
                }}
              >
                Download
              </SecondaryButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <Box
        display="flex"
        justifyContent="flex-start"
        mt={2}
        sx={{ ml: { xs: 1, md: 2 } }}
      >
        <Link
          sx={{
            color: 'var(--contrast)',
            textTransform: 'capitalize',
            fontSize: isMobile ? '11px' : '14px',
            background: 'none',
            cursor: 'pointer',
          }}
        >
          Load More
        </Link>
      </Box>
    </Table>
  );
};

export default PaymentTable;
