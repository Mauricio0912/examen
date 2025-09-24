// styles/AppStyles.js
import { StyleSheet } from 'react-native';

export const appStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 50,
    paddingHorizontal: 15,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  etiqueta: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 8,
    color: '#555',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '80%',
    textAlign: 'center',
    backgroundColor: 'white',
    borderRadius: 5,
    alignSelf: 'center',
    marginBottom: 10,
  },
  filaMonedas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  botonConvertir: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
    width: '60%',
    alignItems: 'center',
    alignSelf: 'center',
  },
  textoBotonConvertir: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botonLimpiar: {
    backgroundColor: '#ff6b6b',
    padding: 10,
    borderRadius: 8,
    marginTop: 15,
    marginBottom: 30,
    width: '40%',
    alignItems: 'center',
    alignSelf: 'center',
  },
  textoBotonLimpiar: {
    color: 'white',
    fontSize: 14,
  },
  tasaInfo: {
    fontSize: 12,
    marginTop: 10,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});