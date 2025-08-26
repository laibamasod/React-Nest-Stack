import React from 'react';
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
} from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { MenuProps } from '../../../types/types';
const CustomSelect: React.FC<MenuProps> = ({
  data,
  label,
  placeholder = 'Please select',
  name,
  ...rest
}) => {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormControl
          fullWidth
          variant="outlined"
          error={Boolean(fieldState?.error)}
        >
          <InputLabel id={`${name}-label`}>{label}</InputLabel>
          <Select
            {...field}
            {...rest}
            labelId={`${name}-label`}
            label={label}
            fullWidth
            variant="outlined"
            placeholder={placeholder}
            sx={{
              textAlign: 'left',
            }}
          >
            <MenuItem value="" disabled>
              {placeholder}
            </MenuItem>
            {data.map((item) => (
              <MenuItem key={item.value} value={item.label}>
                {item.label}
              </MenuItem>
            ))}
          </Select>
          {fieldState?.error && (
            <FormHelperText>{fieldState.error.message}</FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
};

export default CustomSelect;
