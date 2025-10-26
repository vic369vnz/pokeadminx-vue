// src/composables/useFetch.js

import { ref, onMounted } from 'vue';
import axios from 'axios';

export function useFetch(url) {
  // 1. Estados reactivos para manejar la respuesta, carga y error
  const data = ref(null);
  const error = ref(null);
  const loading = ref(true);

  const fetchData = async () => {
    loading.value = true;
    error.value = null; // Reiniciar error al iniciar la petición

    try {
      const response = await axios.get(url);
      data.value = response.data; // Asignar la data recibida
      // console.log(data.value.results);
      
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false; // Terminar la carga
    }
  };

  // 2. Ejecutar la petición automáticamente cuando el componente se monta
  onMounted(fetchData);

  // 3. Retornar los estados reactivos
  return { data, error, loading, fetchData };
}