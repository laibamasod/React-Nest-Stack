import React from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { CheckBoxProps } from '../../../types/types';

const CheckBox: React.FC<CheckBoxProps> = ({ name, label, ...rest }) => {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <FormControlLabel
          control={
            <Checkbox
              {...rest}
              checked={field.value === true}
              onChange={(e) => field.onChange(e.target.checked)}
            />
          }
          label={label}
        />
      )}
    />
  );
};

export default CheckBox;
