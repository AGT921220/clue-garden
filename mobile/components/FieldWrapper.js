import React from 'react';
import { View, Text } from 'react-native';

const FieldWrapper = ({ children, error, touched, style }) => {
  return (
    <>
      {children}
      {!!touched && !!error && <Text style={style}>{error}</Text>}
    </>
  );
};

export default FieldWrapper;
