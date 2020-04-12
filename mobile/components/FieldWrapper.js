import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const FieldWrapper = ({ children, error, touched, required }) => {
  const showError = !!touched && !!error;
  const showAsterisk = showError || required;
  return (
    <View style={{ position: 'relative' }}>
      <FontAwesome
        name="asterisk"
        size={12}
        color={showError ? "#E3352E" : '#A9C375'}
        style={{
          position: 'absolute',
          left: -20,
          top: 14,
          display: showAsterisk ? 'flex' : 'none'
        }}
      />
      {children}
    </View>
  );
};

export default FieldWrapper;
