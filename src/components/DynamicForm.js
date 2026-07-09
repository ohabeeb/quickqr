// src/components/DynamicForm.js
import React from 'react';
import { View, Text, TextInput } from 'react-native';
import theme from '../constants/theme';

const DynamicForm = ({ fields, values, onChangeField, errors = {} }) => {
  return (
    <View style={{ marginBottom: theme.spacing.md }}>
      {fields.map((field) => {
        const hasError = Boolean(errors[field.key]);

        return (
          <View key={field.key} style={{ marginBottom: theme.spacing.md }}>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontSize: theme.fontSize.label,
                marginBottom: theme.spacing.sm,
              }}>
              {field.label}
            </Text>
            <TextInput
              value={values[field.key] || ''}
              onChangeText={(text) => onChangeField(field.key, text)}
              placeholder={field.placeholder}
              placeholderTextColor={theme.colors.textMuted}
              style={{
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderRadius: theme.radius.md,
                borderWidth: 1,
                borderColor: hasError ? '#E74C3C' : theme.colors.border,
                padding: theme.spacing.md,
                fontSize: theme.fontSize.body,
              }}
            />
            {hasError && (
              <Text
                style={{
                  color: '#E74C3C',
                  fontSize: theme.fontSize.label,
                  marginTop: theme.spacing.sm,
                }}>
                {errors[field.key]}
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );
};

export default DynamicForm;
