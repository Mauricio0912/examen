// styles/ComponentStyles.js
import { StyleSheet } from 'react-native';

export const componentStyles = StyleSheet.create({
  botonMoneda: {
    backgroundColor: '#ddd',
    padding: 6,
    borderRadius: 8,
    width: '22%',
    alignItems: 'center',
    height: 55,
    justifyContent: 'center',
  },
  botonSeleccionado: {
    backgroundColor: '#4CAF50',
  },
  codigoMoneda: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 11,
    textAlign: 'center',
  },
  nombreMoneda: {
    color: '#666',
    fontSize: 8,
    textAlign: 'center',
    marginTop: 2,
    lineHeight: 9,
  },
  resultado: {
    fontSize: 18,
    marginTop: 15,
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    color: '#2196F3',
    fontWeight: 'bold',
    textAlign: 'center',
    alignSelf: 'center',
    minWidth: '70%',
  },
});