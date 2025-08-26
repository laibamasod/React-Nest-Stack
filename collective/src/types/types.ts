// src/types.ts
import {
  OutlinedTextFieldProps,
  CheckboxProps,
  DrawerProps,
} from '@mui/material';
import { OutlinedSelectProps } from '@mui/material/Select';
import { Control, Path, FieldValues, PathValue } from 'react-hook-form';
import { SvgIconComponent } from '@mui/icons-material';
import React, { ReactNode } from 'react';
import PublicIcon from '@mui/icons-material/Public';
import InstagramIcon from '@mui/icons-material/Instagram';
import defaultAvatar from '/placeholder.png';
export interface StepProps {
  activeStep?: number;
  handleNext: () => void;
  handleBack?: () => void;
}

export interface InputProps<T extends FieldValues = FieldValues>
  extends OutlinedTextFieldProps {
  name: Path<T>;
  maxLength?: number;
  defaultValue?: PathValue<T, Path<T>>;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface CheckBoxProps<T extends FieldValues = FieldValues>
  extends CheckboxProps {
  name: Path<T>;
  label: string;
}

export interface MenuProps<T extends FieldValues = FieldValues>
  extends OutlinedSelectProps {
  name: Path<T>;
  data: { label: string; value: string }[];
}

export type PersonalSchema = {
  name: string;
  email: string;
  password: string;
  termsAndConditions: boolean;
};

export type ResidencySchema = {
  phoneNumber: string;
  address: string;
  countryOfResidence: string;
};

export type BvnSchema = {
  bankVerificationNumber: string;
};

export type RegFormData = PersonalSchema | ResidencySchema | BvnSchema;

// Define the type for a single item
export interface Item {
  primary: string;
  secondary: string;
  img: string;
}

// Define the type for itemData
export interface ItemList {
  title: string;
  items: Item[];
  borderRadius?: string;
  isRating?: boolean;
  icon: SvgIconComponent;
}

export interface ActionCardProps {
  imgSrc: string;
  title: string;
  subTitle: string;
  onButtonClick: () => void;
  buttonLabel: string;
  isButtonActive: boolean;
  buttonActiveColor: string;
  buttonInactiveColor?: string;
}

export type Post = {
  avatar: string;
  name: string;
  time: string;
  content: string;
  image: string;
};

export type TimelineProps = {
  postsData: Post[];
};

export type Job = {
  image: string;
  title: string;
  company: string;
  location: string;
  pay: string;
};

export type JobProps = {
  jobsData: Job[];
};

export interface NotificationsProps {
  open: boolean;
  id?: string | undefined;
  anchorElNotf?: HTMLElement | null;
  setAnchorElNotf: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
}

export interface SideNavProps {
  open?: boolean;
  toggleDrawer?: () => void;
}

export interface NavDrawerProps extends SideNavProps {
  defaultStyles?: NonNullable<DrawerProps['PaperProps']>['sx'];
  drawer: ReactNode;
}

export interface MessageFeedProps {
  handleBack: () => void;
  isMobile: boolean;
  selectedChat: number | null;
}

export type ChatListProps = {
  onChatSelect: (chatId: number) => void;
};

export interface SettingsNavProps {
  activePage: string;
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
}

export interface ChartProps {
  series: number[];
  labels: string[];
  colors: string[];
  name?: string;
  value?: number;
  legend?: boolean;
  width?: number;
  height?: number;
}

export interface ProgressProps {
  value: number;
  heading: string;
  title: string;
  subtitle?: string;
}

export interface NotificationItemProps {
  title: string;
  subtitle: string;
  isMobile?: boolean;
  checked: boolean;
  handleChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => void;
}

export enum PageTypes {
  GENERAL = 'General',
  SECURITY = 'Security',
  NOTIFICATIONS = 'Notifications',
  BILLING = 'Billing',
  ANALYTICS = 'Analytics',
}

type SocialLink = Map<string, JSX.Element>;

export const defaultLinks: SocialLink = new Map([
  [
    'https://instagram.com/uidesigndaily',
    React.createElement(InstagramIcon, { sx: { color: 'black' } }),
  ],
  [
    'https://dribbble.com/uidesigndaily',
    React.createElement(PublicIcon, { sx: { color: 'black' } }),
  ],
]);

export interface GeneralFormValues {
  firstName: string;
  lastName: string;
  location: string;
  profession: string;
  bio: string;
  profilePicture: string;
  links: { url: string }[];
}

export interface FileInputProps<T extends FieldValues = FieldValues> {
  name: Path<T>;
  control?: Control<T>;
}

export const defaultGeneralValues: GeneralFormValues = {
  firstName: 'Ildiko',
  lastName: 'Gaspar',
  location: 'emailiis@example.com',
  profession: 'UI/UX Designer',
  bio: 'Open-Source designer @ UI Design Daily',
  profilePicture: defaultAvatar,
  links: [...defaultLinks.keys()].map((url) => ({ url: url })),
};

export interface SecurityFormValues {
  oldPassword: string;
  newPassword: string;
}

export const defaultSecurityValues: SecurityFormValues = {
  oldPassword: 'gaspar',
  newPassword: 'ildiko',
};

export const checkboxData = [
  {
    label: 'New follower',
    checked: true,
  },
  {
    label: 'Someone you followed posted',
    checked: true,
  },
  { label: 'Post like' },
  { label: 'Post added to collection' },
  { label: 'Post downloaded' },
];

export interface LoginFormProps {
  setActiveScreen: (screen: number) => void;
}

export type Article = {
  id: number;
  title: string;
  author: string;
  estimatedTime: string;
  heroImg: string;
  content: string;
  createdAt: string;
};

export interface ArticleContentProps {
  selectedArticle: {
    heroImg: string;
    title: string;
    author: string;
    estimatedTime: string;
    content: string;
    createdAt: string;
  };
  handleBackButtonClick: () => void;
}

export interface AuthState {
  accessToken: string;
}

export interface AuthContextType {
  auth: AuthState | undefined | null;
  setAuth: React.Dispatch<React.SetStateAction<AuthState | undefined | null>>;
  persist: boolean;
  setPersist: React.Dispatch<React.SetStateAction<boolean>>;
}
