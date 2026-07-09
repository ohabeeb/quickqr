// src/components/TypeSelector.js
import React from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';
import qrTypes from '../constants/qrTypes';
import theme from '../constants/theme';

const TypeSelector = ({ selectedType, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginBottom: theme.spacing.lg }}>
      {Object.entries(qrTypes).map(([key, config]) => {
        const isActive = key === selectedType;
        return (
          <TouchableOpacity
            key={key}
            onPress={() => onSelect(key)}
            style={{
              backgroundColor: isActive
                ? theme.colors.primary
                : theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1,
              borderColor: isActive
                ? theme.colors.primary
                : theme.colors.border,
              paddingVertical: theme.spacing.sm,
              paddingHorizontal: theme.spacing.md,
              marginRight: theme.spacing.sm,
            }}>
            <Text
              style={{
                color: isActive ? '#FFFFFF' : theme.colors.textMuted,
                fontSize: theme.fontSize.label,
                fontWeight: '600',
              }}>
              {config.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default TypeSelector;
