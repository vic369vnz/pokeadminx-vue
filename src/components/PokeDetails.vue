<script setup>
import { ref } from 'vue';

// Pokemon Details

defineProps({
  pokemonId: Number,
  pokemonName: String,
  pokemonType: String,
  created: Date,
  image: String,
}) 



// const pokemonName = ref('Charizard')

// // 1. Datos reactivos (Estado)
// const mensaje = ref('¡Hola desde mi primer componente Vue 3!');

// // 2. Funciones (Métodos)
// const cambiarMensaje = () => {
//   mensaje.value = 'El mensaje ha sido actualizado. ¡Éxito!';
// };

</script>

<template>
  <div class="mi-componente">
    <h1>{{ pokemonName }}</h1>
    <button @click="cambiarMensaje">Cambiar Mensaje</button>
  </div>
</template>

<style scoped>
/* 3. Estilos (scoped para que solo afecten a este componente) */
.mi-componente {
    max-width: 350px;
    width: 100%;
    background-color: #ffffff;
    min-height: 400px;
  padding: 20px;
  border: 1px solid #42b883; /* El color verde de Vue */
  border-radius: 8px;
  text-align: center;
}

h1 {
  color: #35495e; /* El color azul oscuro de Vue */
}
</style>