// components/Resultado.js
import React from 'react';
import { Text } from 'react-native';
import { componentStyles } from '../styles/ComponentStyles';

export const Resultado = ({ cantidad, moneda }) => {
  return (
    <Text style={componentStyles.resultado}>
      Resultado: {cantidad} {moneda}
    </Text>
  );
};