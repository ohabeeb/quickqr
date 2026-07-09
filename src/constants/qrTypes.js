import {
  formatURL,
  formatPlainText,
  formatPhone,
  formatEmail,
  formatSMS,
  formatWifi,
  formatContact,
} from '../utils/qrFormatters';

const PHONE_PATTERN = /^\+?[0-9]{7,15}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https?:\/\/.+\..+/;

const qrTypes = {
  url: {
    label: 'URL',
    formatter: formatURL,
    fields: [
      {
        key: 'url',
        label: 'Website URL',
        placeholder: 'https://example.com',
        required: true,
        pattern: URL_PATTERN,
        errorMessage: 'Enter a valid URL starting with http:// or https://',
      },
    ],
  },
  text: {
    label: 'Plain Text',
    formatter: formatPlainText,
    fields: [
      {
        key: 'text',
        label: 'Text',
        placeholder: 'Enter any text',
        required: true,
      },
    ],
  },
  phone: {
    label: 'Phone Call',
    formatter: formatPhone,
    fields: [
      {
        key: 'phone',
        label: 'Phone Number',
        placeholder: '+2348012345678',
        required: true,
        pattern: PHONE_PATTERN,
        errorMessage: 'Enter a valid phone number (7–15 digits)',
      },
    ],
  },
  email: {
    label: 'Email',
    formatter: formatEmail,
    fields: [
      {
        key: 'email',
        label: 'Email Address',
        placeholder: 'someone@email.com',
        required: true,
        pattern: EMAIL_PATTERN,
        errorMessage: 'Enter a valid email address',
      },
      {
        key: 'subject',
        label: 'Subject (optional)',
        placeholder: '',
        required: false,
      },
      {
        key: 'body',
        label: 'Message (optional)',
        placeholder: '',
        required: false,
      },
    ],
  },
  sms: {
    label: 'SMS',
    formatter: formatSMS,
    fields: [
      {
        key: 'phone',
        label: 'Phone Number',
        placeholder: '+2348012345678',
        required: true,
        pattern: PHONE_PATTERN,
        errorMessage: 'Enter a valid phone number (7–15 digits)',
      },
      {
        key: 'message',
        label: 'Message (optional)',
        placeholder: '',
        required: false,
      },
    ],
  },
  wifi: {
    label: 'WiFi',
    formatter: formatWifi,
    fields: [
      {
        key: 'ssid',
        label: 'Network Name (SSID)',
        placeholder: 'MyWiFi',
        required: true,
      },
      { key: 'password', label: 'Password', placeholder: '', required: false },
    ],
  },
  contact: {
    label: 'Contact',
    formatter: formatContact,
    fields: [
      {
        key: 'name',
        label: 'Full Name',
        placeholder: 'John Doe',
        required: true,
      },
      {
        key: 'phone',
        label: 'Phone (optional)',
        placeholder: '',
        required: false,
        pattern: PHONE_PATTERN,
        errorMessage: 'Enter a valid phone number',
      },
      {
        key: 'email',
        label: 'Email (optional)',
        placeholder: '',
        required: false,
        pattern: EMAIL_PATTERN,
        errorMessage: 'Enter a valid email address',
      },
      {
        key: 'org',
        label: 'Organization (optional)',
        placeholder: '',
        required: false,
      },
    ],
  },
};

export default qrTypes;
