import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { QRDisplay, TypeSelector, DynamicForm } from '../components';
import qrTypes from '../constants/qrTypes';
import validateFields from '../utils/validateFields';
import theme from '../constants/theme';

const HI_RES_WIDTH = 900;
const HI_RES_QR_SIZE = 600;

const GeneratorScreen = () => {
  const [selectedType, setSelectedType] = useState('url');
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [qrValue, setQrValue] = useState('');
  const [logoUri, setLogoUri] = useState(null);
  const printShotRef = useRef(null);

  const currentConfig = qrTypes[selectedType];

  const handleTypeChange = (type) => {
    setSelectedType(type);
    setValues({});
    setErrors({});
    setQrValue('');
    // Logo is a branding choice independent of QR content type,
    // so it deliberately survives a type switch — not reset here.
  };

  const handleChangeField = (key, text) => {
    setValues((prev) => ({ ...prev, [key]: text }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleGenerate = () => {
    const validationErrors = validateFields(currentConfig.fields, values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setQrValue('');
      return;
    }

    const result = currentConfig.formatter(values);
    setQrValue(result);
  };

  const handlePickLogo = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        console.log('Permission denied');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (result.canceled) return;

      const pickedUri = result.assets[0].uri;
      const response = await fetch(pickedUri);
      const blob = await response.blob();

      const reader = new FileReader();
      reader.onload = () => setLogoUri(reader.result);
      reader.onerror = (error) => console.log('Logo read failed:', error);
      reader.readAsDataURL(blob);
    } catch (error) {
      console.log('Logo pick failed:', error);
    }
  };
  const handleRemoveLogo = () => setLogoUri(null);

  const handleShare = async () => {
    try {
      const uri = await printShotRef.current.capture();
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) return;
      await Sharing.shareAsync(uri);
    } catch (error) {
      console.log('Share failed:', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg }}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.fontSize.heading,
            fontWeight: '600',
            marginBottom: theme.spacing.lg,
          }}>
          QuickQR
        </Text>

        <TypeSelector selectedType={selectedType} onSelect={handleTypeChange} />

        <DynamicForm
          fields={currentConfig.fields}
          values={values}
          onChangeField={handleChangeField}
          errors={errors}
        />

        <TouchableOpacity
          onPress={logoUri ? handleRemoveLogo : handlePickLogo}
          style={{
            borderRadius: theme.radius.md,
            borderWidth: 1,
            borderColor: theme.colors.border,
            paddingVertical: theme.spacing.md,
            alignItems: 'center',
            marginBottom: theme.spacing.md,
          }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.fontSize.body,
              fontWeight: '600',
            }}>
            {logoUri ? 'Remove Logo' : 'Add Logo'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleGenerate}
          style={{
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radius.md,
            paddingVertical: theme.spacing.md,
            alignItems: 'center',
            marginBottom: theme.spacing.xl,
          }}>
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: theme.fontSize.body,
              fontWeight: '600',
            }}>
            Generate
          </Text>
        </TouchableOpacity>

        {/* Visible on-screen preview */}
        <View style={{ alignItems: 'center' }}>
          {qrValue.length > 0 && (
            <View
              style={{
                backgroundColor: '#FFFFFF',
                paddingVertical: theme.spacing.xl,
                paddingHorizontal: theme.spacing.lg,
                borderRadius: theme.radius.lg,
                alignItems: 'center',
                width: 300,
              }}>
              <Text
                style={{
                  color: '#1B1B24',
                  fontSize: 24,
                  fontWeight: '700',
                  marginBottom: theme.spacing.lg,
                  textAlign: 'center',
                }}>
                {currentConfig.label} QR Code
              </Text>
              <QRDisplay value={qrValue} logo={logoUri} />
            </View>
          )}

          {qrValue.length > 0 && (
            <TouchableOpacity
              onPress={handleShare}
              style={{
                marginTop: theme.spacing.lg,
                borderRadius: theme.radius.md,
                borderWidth: 1,
                borderColor: theme.colors.primary,
                paddingVertical: theme.spacing.md,
                paddingHorizontal: theme.spacing.lg,
              }}>
              <Text
                style={{
                  color: theme.colors.primary,
                  fontSize: theme.fontSize.body,
                  fontWeight: '600',
                }}>
                Save / Share 
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Hidden high-res card — export only */}
        {qrValue.length > 0 && (
          <View style={{ position: 'absolute', top: -10000, left: -10000 }}>
            <ViewShot
              ref={printShotRef}
              options={{ format: 'png', quality: 1 }}>
              <View
                style={{
                  backgroundColor: '#FFFFFF',
                  paddingVertical: 60,
                  paddingHorizontal: 40,
                  alignItems: 'center',
                  width: HI_RES_WIDTH,
                }}>
                <Text
                  style={{
                    color: '#1B1B24',
                    fontSize: 64,
                    fontWeight: '700',
                    marginBottom: 40,
                    textAlign: 'center',
                  }}>
                  {currentConfig.label} QR Code
                </Text>
                <QRDisplay
                  value={qrValue}
                  size={HI_RES_QR_SIZE}
                  logo={logoUri}
                />
              </View>
            </ViewShot>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default GeneratorScreen;
