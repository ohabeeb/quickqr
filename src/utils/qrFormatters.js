// src/utils/qrFormatters.js

// Each formatter takes a fields object and returns the correctly
// patterned string a scanner app knows how to interpret.

export const formatURL = ({ url }) => url.trim();

export const formatPlainText = ({ text }) => text.trim();

export const formatPhone = ({ phone }) => `tel:${phone.trim()}`;

export const formatEmail = ({ email, subject = '', body = '' }) => {
  const params = new URLSearchParams();
  if (subject) params.append('subject', subject);
  if (body) params.append('body', body);
  const query = params.toString();
  return `mailto:${email.trim()}${query ? `?${query}` : ''}`;
};

export const formatSMS = ({ phone, message = '' }) => {
  return `sms:${phone.trim()}${
    message ? `?body=${encodeURIComponent(message)}` : ''
  }`;
};

export const formatWifi = ({ ssid, password = '', encryption = 'WPA' }) => {
  // encryption can be WPA, WEP, or nopass (open network)
  const enc = encryption === 'nopass' ? 'nopass' : encryption;
  return `WIFI:T:${enc};S:${ssid};P:${password};;`;
};

export const formatContact = ({ name, phone = '', email = '', org = '' }) => {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${name}`,
    phone ? `TEL:${phone}` : null,
    email ? `EMAIL:${email}` : null,
    org ? `ORG:${org}` : null,
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\n');
};
