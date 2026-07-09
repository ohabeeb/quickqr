// src/components/QRDisplay.js
import React from 'react';
import { View, Image } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

const QRDisplay = ({ value, size = 220, logo = null }) => {
  if (!value) return null;

  const logoSize = size * 0.2;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <QRCode value={value} size={size} ecl={logo ? 'H' : 'M'} />

      {logo && (
        <View
          style={{
            position: 'absolute',
            width: logoSize,
            height: logoSize,
            backgroundColor: '#FFFFFF',
            borderRadius: 8,
            padding: 4,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Image
            source={{ uri: logo }}
            style={{ width: logoSize - 8, height: logoSize - 8, borderRadius: 4 }}
            resizeMode="cover"
          />
        </View>
      )}
    </View>
  );
};

export default QRDisplay;