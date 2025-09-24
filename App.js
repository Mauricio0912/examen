import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';

// Importar componentes personalizados
import { BotonMoneda, Resultado } from './components';

// Importar servicios
import { obtenerTasaCambio } from './services/currencyApi';

// Importar constantes
import { CURRENCIES } from './constants/currencies';

// Importar utilidades
import { validarSoloNumeros, validarCantidad } from './utils/validators';

// Importar estilos
import { appStyles } from './styles/AppStyles';

export default function App() {
  // Estados de la aplicación
  const [cantidad, setCantidad] = useState('');
  const [monedaOrigen, setMonedaOrigen] = useState('USD');
  const [monedaDestino, setMonedaDestino] = useState('EUR');
  const [resultado, setResultado] = useState(0);
  const [tasaActual, setTasaActual] = useState(0);
  const [cargando, setCargando] = useState(false);

  // Función para manejar cambios en el input de cantidad
  const manejarCambioTexto = (texto) => {
    if (validarSoloNumeros(texto)) {
      setCantidad(texto);
    }
  };

  // Función para obtener y mostrar tasa de cambio
  const actualizarTasaCambio = async () => {
    setCargando(true);
    const { tasa, error } = await obtenerTasaCambio(monedaOrigen, monedaDestino);
    
    if (error) {
      Alert.alert('Error', error);
    } else {
      setTasaActual(tasa);
    }
    setCargando(false);
  };

  // Función para convertir moneda
  const convertirMoneda = async () => {
    const { esValido, mensaje } = validarCantidad(cantidad);
    
    if (!esValido) {
      Alert.alert('Error', mensaje);
      return;
    }

    const { tasa, error } = await obtenerTasaCambio(monedaOrigen, monedaDestino);
    
    if (error) {
      Alert.alert('Error', error);
      return;
    }

    if (tasa > 0) {
      const cantidadNumero = parseFloat(cantidad);
      const resultadoConversion = cantidadNumero * tasa;
      setResultado(resultadoConversion.toFixed(2));
    }
  };

  // Función para limpiar campos
  const limpiar = () => {
    setCantidad('');
    setResultado(0);
  };

  // Función para renderizar una fila de botones de moneda
  const renderizarFilaMonedas = (monedas, esTipoOrigen = true) => {
    const monedaSeleccionada = esTipoOrigen ? monedaOrigen : monedaDestino;
    const setMonedaFunc = esTipoOrigen ? setMonedaOrigen : setMonedaDestino;

    return (
      <View style={appStyles.filaMonedas}>
        {monedas.map(moneda => (
          <BotonMoneda
            key={moneda}
            moneda={moneda}
            onPress={setMonedaFunc}
            seleccionada={monedaSeleccionada === moneda}
          />
        ))}
      </View>
    );
  };

  // Efecto para actualizar tasa cuando cambian las monedas
  useEffect(() => {
    actualizarTasaCambio();
  }, [monedaOrigen, monedaDestino]);

  // Dividir currencies en filas de 4
  const filas = [];
  for (let i = 0; i < CURRENCIES.length; i += 4) {
    filas.push(CURRENCIES.slice(i, i + 4));
  }

  return (
    <ScrollView style={appStyles.container}>
      <Text style={appStyles.titulo}> Conversor de Divisas</Text>
      
      <Text style={appStyles.etiqueta}>Cantidad:</Text>
      <TextInput
        style={appStyles.input}
        value={cantidad}
        onChangeText={manejarCambioTexto}
        placeholder="Ingresa la cantidad"
        keyboardType="numeric"
      />

      <Text style={appStyles.etiqueta}>De:</Text>
      {filas.map((fila, index) => (
        <View key={`origen-${index}`}>
          {renderizarFilaMonedas(fila, true)}
        </View>
      ))}

      <Text style={appStyles.etiqueta}>A:</Text>
      {filas.map((fila, index) => (
        <View key={`destino-${index}`}>
          {renderizarFilaMonedas(fila, false)}
        </View>
      ))}

      <TouchableOpacity style={appStyles.botonConvertir} onPress={convertirMoneda}>
        <Text style={appStyles.textoBotonConvertir}>
          {cargando ? 'Convirtiendo...' : 'Convertir'}
        </Text>
      </TouchableOpacity>

      <Resultado cantidad={resultado} moneda={monedaDestino} />

      {tasaActual > 0 && (
        <Text style={appStyles.tasaInfo}>
          1 {monedaOrigen} = {tasaActual.toFixed(4)} {monedaDestino}
        </Text>
      )}

      <TouchableOpacity style={appStyles.botonLimpiar} onPress={limpiar}>
        <Text style={appStyles.textoBotonLimpiar}>Limpiar</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </ScrollView>
  );
}