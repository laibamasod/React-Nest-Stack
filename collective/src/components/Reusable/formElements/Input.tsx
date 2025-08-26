import { TextField, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { Controller, FieldValues, useFormContext } from 'react-hook-form';
import { InputProps } from '../../../types/types';
const Input = <T extends FieldValues>({
  name,
  maxLength,
  label,
  placeholder,
  type = 'text',
  variant,
  defaultValue,
  ...rest
}: InputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          {...rest}
          fullWidth
          variant={variant}
          label={label}
          placeholder={placeholder}
          error={!!fieldState?.error}
          helperText={fieldState?.error?.message}
          type={type === 'password' && !showPassword ? 'password' : 'text'}
          sx={rest.sx}
          slotProps={{
            ...rest.slotProps,
            htmlInput: {
              maxLength: maxLength,
            },
            ...(type === 'password' && {
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                    >
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }),
          }}
        />
      )}
    />
  );
};

export default Input;
