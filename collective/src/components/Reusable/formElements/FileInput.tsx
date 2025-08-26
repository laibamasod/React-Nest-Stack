import { Controller, FieldValues, useFormContext } from 'react-hook-form';
import { FileInputProps } from '../../../types/types';
import { styled, useTheme } from '@mui/material/styles';
import PrimaryButton from './PrimaryButton';
import { useMediaQuery } from '@mui/material';

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});
const FileInput = <T extends FieldValues>({ name }: FileInputProps<T>) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange } }) => (
        <PrimaryButton
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          sx={{
            height: isMobile ? '15px' : '40px',
            width: isMobile ? '130px' : '150px',
            fontSize: isMobile ? '0.6rem' : '0.8rem',
            p: 2,
          }}
        >
          Change Picture
          <VisuallyHiddenInput
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const objectUrl = URL.createObjectURL(file);
                onChange(objectUrl);
              }
            }}
          />
        </PrimaryButton>
      )}
    />
  );
};

export default FileInput;
