// utils/validators.js
// Funciones de validación reutilizables

// Valida que el texto solo contenga números y un punto decimal
export const validarSoloNumeros = (texto) => {
  const soloNumeros = /^[0-9]*\.?[0-9]*$/;
  return soloNumeros.test(texto) || texto === '';
};

// Valida que la cantidad sea un número válido
export const validarCantidad = (cantidad) => {
  if (!cantidad || cantidad === '') {
    return { esValido: false, mensaje: 'Por favor ingresa una cantidad' };
  }

  const cantidadNumero = parseFloat(cantidad);
  if (isNaN(cantidadNumero)) {
    return { esValido: false, mensaje: 'Ingresa solo números' };
  }

  return { esValido: true, mensaje: '' };
};