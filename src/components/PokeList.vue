<script setup>
import { useFetch } from '@/composables/useFetch';
import { watch } from 'vue';

const API_URL = 'https://pokeapi.co/api/v2/pokemon/'

const { data: pokeData, error, loading } = useFetch(API_URL)

const extractPokemonId = (url) => {
    // 💡 FIX CLAVE: Si la URL no existe o no es una cadena, retorna un valor seguro (e.g., null o un valor aleatorio)
    if (!url || typeof url !== 'string') {
        // Retornamos el nombre temporalmente o un valor seguro si la URL no es válida.
        // Opcional: Podrías retornar Math.random() si necesitas una key única, pero es mejor debuggear por qué falta la URL.
        return null; 
    }
    
    // Tu lógica original (que está bien, asumiendo una URL válida):
    // Ejemplo: 'https://pokeapi.co/api/v2/pokemon/1/'
    const parts = url.slice(0, -1).split('/');
    return parts[parts.length - 1];
};

// Usa un 'watch' para ver los datos cuando llegan (solo para debugar)
watch(pokeData, (newVal) => {
    if (newVal) {
        console.log("Objeto completo de la API:", newVal);
        console.log("Solo el array de Pokemons:", newVal.results);
    }
});


</script>

<template>
    <div class="main-container">
        <h1 class="nice-title">Lista de Pokémons 💎</h1>

        <div v-if="loading">
            Cargando datos...
        </div>

        <div v-else-if="error" class="error">
            ¡Oops! Hubo un error al cargar: {{ error.message }}
        </div>
        
        <ul v-else-if="pokeData?.results?.length" class="pokemon-grid"> 
            <li 
                v-for="pokemon in pokeData.results" 
                :key="extractPokemonId(pokemon.url) || pokemon.name"
            >
                <div v-if="pokemon" class="pokemon-card"> 
                    <span class="pokemon-id">#{{ extractPokemonId(pokemon.url) }}</span>
                    
                    <h2>{{ pokemon.name.toUpperCase() }}</h2> 
                    
                    <a :href="pokemon.url" target="_blank" class="card-link">
                        Ver Detalles
                    </a>
                </div>
            </li>
        </ul>

        <div v-else>
            No se encontraron pokemons.
        </div>
    </div>
</template>

<style scoped>
.main-container {
    width: 100%;
    padding: 0!important;
}
/* ---------------------------------- */
/* ESTILOS DE LA LISTA / GRID    */
/* ---------------------------------- */
.pokemon-grid {
    list-style: none; /* Quitar los puntos de la lista */
    padding: 1rem;
    margin: 0;
    display: grid;
    /* Grid de 4 columnas en pantallas grandes, flexibles y responsivas */
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px; /* Espacio entre las cards */
}

/* ➡️ Media Query: Optimización para pantallas pequeñas (móviles) */
@media (max-width: 600px) {
    .pokemon-grid {
        /* Reducimos el mínimo a 150px o forzamos 1 columna */
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        /* O podrías forzar una sola columna siempre:
        grid-template-columns: 1fr;
        */
    }
}

/* Asegurar que el padding del contenedor sea bueno en móvil */
.main-container {
    padding: 0.5rem; /* Menos padding en los bordes para aprovechar el espacio */
}

/* ---------------------------------- */
/* ESTILOS DE CADA CARD       */
/* ---------------------------------- */
.pokemon-card {
    background-color: #ffffff; /* Fondo blanco */
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    padding: 20px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); /* Sombra suave para efecto 3D */
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    position: relative;
    overflow: hidden;
}

.pokemon-card:hover {
    transform: translateY(-5px); /* Pequeño efecto al pasar el mouse */
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

/* Título (Nombre del Pokémon) */
h2 {
    font-size: 1.4em;
    color: #333;
    margin-top: 5px;
    margin-bottom: 15px;
    text-transform: capitalize; /* Asegurar que el nombre se vea bien */
}

/* Badge del ID */
.pokemon-id {
    position: absolute;
    top: 0;
    right: 0;
    background-color: #ff5252; /* Rojo vibrante */
    color: white;
    padding: 5px 10px;
    font-size: 0.9em;
    font-weight: bold;
    border-bottom-left-radius: 12px;
}

/* Enlace/Botón de Detalles */
.card-link {
    display: inline-block;
    padding: 8px 15px;
    background-color: #3498db; /* Azul primario */
    color: white;
    text-decoration: none;
    border-radius: 8px;
    font-weight: 500;
    transition: background-color 0.3s ease;
}

.card-link:hover {
    background-color: #2980b9;
}

/* Estilos de error y carga */
.error {
    color: red;
    border: 1px solid red;
    padding: 10px;
}

.nice-title {
    color: #fff;
    padding: 1rem;
    background-color: #efc229;
    margin: 0;
}
</style>