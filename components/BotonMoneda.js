// components/BotonMoneda.js
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { CURRENCY_NAMES } from '../constants/currencies';
import { componentStyles } from '../styles/ComponentStyles';

export const BotonMoneda = ({ moneda, onPress, seleccionada }) => {
  return (
    <TouchableOpacity 
      style={[
        componentStyles.botonMoneda, 
        seleccionada ? componentStyles.botonSeleccionado : null
      ]} 
      onPress={() => onPress(moneda)}
    >
      <Text style={componentStyles.codigoMoneda}>{moneda}</Text>
      <Text style={componentStyles.nombreMoneda}>
        {CURRENCY_NAMES[moneda]}
      </Text>
    </TouchableOpacity>
  );
};