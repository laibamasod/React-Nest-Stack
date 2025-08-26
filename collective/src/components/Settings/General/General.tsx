import {
  Avatar,
  Box,
  Typography,
  InputAdornment,
  IconButton,
  useMediaQuery,
  useTheme,
  FormControl,
} from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import AddIcon from '@mui/icons-material/Add';
import {
  defaultLinks,
  defaultGeneralValues,
  GeneralFormValues,
} from '../../../types/types';
import Input from '../../Reusable/formElements/Input';
import {
  useFieldArray,
  useForm,
  useWatch,
  FormProvider,
} from 'react-hook-form';
import defaultAvatar from '/placeholder.png';
import FileInput from '../../Reusable/formElements/FileInput';
import SecondaryButton from '../../Reusable/formElements/SecondaryButton';

const General = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const methods = useForm<GeneralFormValues>({
    defaultValues: defaultGeneralValues,
  });
  const { handleSubmit, control, setValue } = methods;
  const { fields, append } = useFieldArray({
    control,
    name: 'links',
  });
  const profilePicture = useWatch({
    control,
    name: 'profilePicture',
  });

  const handleDeletePicture = () => {
    setValue('profilePicture', defaultAvatar);
  };

  const renderIcon = (url: string) =>
    defaultLinks.get(url) || <PublicIcon sx={{ color: 'black' }} />;

  const onSubmit = (data: GeneralFormValues) => {
    console.log(data);
  };

  return (
    <FormProvider {...methods}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 5,
        }}
      >
        {/* Title */}
        <Typography variant={isMobile ? 'h6' : 'h5'} fontWeight="bold">
          General
        </Typography>

        {/* Form Fields */}
        <FormControl component="form" onSubmit={handleSubmit(onSubmit)}>
          {/* Profile Picture */}
          <Box
            display="flex"
            alignItems="center"
            mb={2}
            sx={{
              gap: { xs: 2, sm: 5 },
            }}
          >
            <Avatar
              src={profilePicture}
              alt="Profile"
              sx={{
                width: isMobile ? 90 : 150,
                height: isMobile ? 90 : 150,
                borderRadius: isMobile ? '15px' : '30px',
                border: '3px solid var(--contrast)',
              }}
            />
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: isMobile ? 1 : 2,
              }}
            >
              {/* Change Picture Button */}
              <FileInput name="profilePicture" />
              <SecondaryButton onClick={handleDeletePicture}>
                Delete Picture
              </SecondaryButton>
            </Box>
          </Box>

          <Box
            display="flex"
            gap={2}
            flexDirection="column"
            sx={{
              '& .MuiTextField-root': {
                backgroundColor: 'white',
              },
            }}
          >
            <Box
              display="flex"
              gap={3}
              sx={{
                flexDirection: { xs: 'column', md: 'row' },
                maxWidth: 600,
                mt: 2,
              }}
            >
              <Input
                name="firstName"
                maxLength={20}
                label="First name"
                variant="outlined"
                sx={{
                  minWidth: { xs: 235, md: '0' },
                  flex: 1,
                  backgroundColor: 'white',
                }}
              />
              <Input
                name="lastName"
                maxLength={20}
                label="Last name"
                variant="outlined"
                sx={{
                  minWidth: { xs: 235, md: '0' },
                  flex: 1,
                  backgroundColor: 'white',
                }}
              />
            </Box>
            <Input
              name="location"
              label="Location"
              variant="outlined"
              sx={{ minWidth: 235, maxWidth: 600 }}
            />

            <Input
              variant="outlined"
              name="profession"
              label="Profession"
              sx={{
                minWidth: 235,
                maxWidth: 600,
              }}
            />

            <Input
              name="bio"
              label="Bio"
              variant="outlined"
              multiline
              rows={3}
              sx={{ minWidth: 235, maxWidth: 600 }}
            />

            {/* Online Presence */}
            <Typography variant="h6" fontWeight="bold" mt={3} mb={1}>
              Online presence
            </Typography>

            {fields.map((field, index) => (
              <Input
                key={field.id}
                variant="outlined"
                name={`links.${index}.url`}
                placeholder="Enter URL"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {renderIcon(field.url)}
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 235, maxWidth: 600 }}
              />
            ))}

            {/* Add Other */}
            <Box display="flex" alignItems="center" mt={1}>
              <IconButton
                size="small"
                color="primary"
                onClick={() => append({ url: '' })}
              >
                <AddIcon />
              </IconButton>
              <Typography
                color="primary"
                sx={{ cursor: 'pointer' }}
                onClick={() => append({ url: '' })}
              >
                Add other
              </Typography>
            </Box>
            {/* <Button type="submit">Submit</Button> */}
          </Box>
        </FormControl>
      </Box>
    </FormProvider>
  );
};

export default General;
