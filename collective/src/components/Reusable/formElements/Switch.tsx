import { Switch, styled } from '@mui/material';

const CustomSwitch = styled(Switch)(() => ({
  width: 100,
  height: 61,
  '& .MuiSwitch-switchBase': {
    padding: 15,
    transform: 'translateX(0)',
    '&.Mui-checked': {
      transform: 'translateX(39px)',
    },
  },
  '& .MuiSwitch-track': {
    borderRadius: 25,
  },
  '& .MuiSwitch-thumb': {
    width: 30,
    height: 30,
    margin: 0,
  },
}));

export default function ToggleSwitch({
  checked,
  handleChange,
}: {
  checked: boolean;
  handleChange: () => void;
}) {
  return <CustomSwitch checked={checked} onChange={handleChange} />;
}
