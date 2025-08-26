import { Box, Typography, Rating } from '@mui/material';
import { ItemList } from '../../../types/types';
import PrimaryButton from '../../Reusable/formElements/PrimaryButton';

const Items = ({ itemData }: { itemData: ItemList }) => {
  return (
    <Box
      sx={{
        width: { md: '220px', lg: '280px' },
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1rem',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        justifyContent: 'center',
      }}
    >
      {/* Header */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 'bold',
          marginBottom: '1rem',
          fontSize: { md: '14px', lg: '18px' },
          color: '#333',
        }}
      >
        {itemData.title}
      </Typography>

      {/* item List */}
      {itemData.items.map((item, index) => (
        <Box
          key={index}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.5rem 0',
            cursor: 'pointer',
            borderBottom:
              index < itemData.items.length - 1 ? '1px solid #ddd' : 'none',
          }}
        >
          {/* item and Info */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img
              src={item.img}
              alt={item.primary}
              style={{
                width: '45px',
                height: '45px',
                marginRight: '0.75rem',
                borderRadius: itemData.borderRadius || '0px',
              }}
            />
            <Box>
              <Typography
                sx={{
                  fontSize: { md: '12px', lg: '14px' },
                  fontWeight: 'bold',
                  color: '#333',
                }}
              >
                {item.primary}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: { md: '10px', lg: '12px' },
                    color: '#777',
                  }}
                >
                  {item.secondary}
                </Typography>
                {itemData.isRating && (
                  <Rating
                    value={Number(item.secondary)} // Convert secondary to a number
                    readOnly
                    precision={0.5} // Allow half-star ratings
                    sx={{
                      fontSize: { md: '11px', lg: '13px' },
                    }}
                  />
                )}
              </Box>
            </Box>
          </Box>
          {/* Chat Icon */}
          <itemData.icon sx={{ color: 'var(--contrast)' }} />
        </Box>
      ))}

      <PrimaryButton
        sx={{
          marginTop: '1rem',
          height: '40px',
          padding: '0 2rem',
          fontSize: { md: '10px', lg: '12px' },
        }}
      >
        View All
      </PrimaryButton>
    </Box>
  );
};

export default Items;
