<template>
  <header class="header-container">

    <!-- Barra de Navegación Principal -->
    <nav class="navbar">
      <div class="navbar-content">
        <div class="navbar-inner-flex">

          <!-- Logo y Marca -->
          <div class="logo-area">
            <!-- Icono de Poké Ball SVG simplificado -->
            <span class="pokeball-icon-wrapper">
              <svg class="pokeball-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="50" fill="white"/>
                <rect x="0" y="47" width="100" height="6" fill="#4B5563"/>
                <circle cx="50" cy="50" r="10" fill="#4B5563"/>
              </svg>
            </span>
            <div class="app-title">
              <span class="app-title-dark">
                Poké
              </span>
              <span class="app-title-light">
                A<span style="font-weight: 600;">dmin</span>x
              </span>
            </div>
          </div>

          <!-- Enlaces de Navegación (Desktop) -->
          <div class="nav-links-desktop">
            <a href="#" class="nav-link">
              <span class="nav-link-content">
                <!-- Icono de Rayo/Pokédex -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-icon"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"/></svg>
                Pokédex
              </span>
              <!-- Icono de Flecha -->
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-arrow"><path d="M6 9l6 6 6-6"/></svg>
            </a>

            <a href="#" class="nav-link">
              <span class="nav-link-content">
                <!-- Icono de Mapa -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-icon"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Regiones
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-arrow"><path d="M6 9l6 6 6-6"/></svg>
            </a>

            <a href="#" class="nav-link">
              <span class="nav-link-content">
                <!-- Icono de Usuarios/Entrenadores -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-icon"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Combates
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nav-arrow"><path d="M6 9l6 6 6-6"/></svg>
            </a>

            <!-- Botón Destacado -->
            <button class="cta-button">
              Ir a mi Equipo
            </button>
          </div>

          <!-- Botón del Menú (Mobile) -->
          <div class="mobile-menu-toggle-area">
            <button
              @click="isMobileMenuOpen = !isMobileMenuOpen"
              class="mobile-menu-button"
              :aria-expanded="isMobileMenuOpen ? 'true' : 'false'"
              aria-label="Abrir menú"
            >
              <!-- Icono de Hamburguesa / Cerrar -->
              <svg v-if="!isMobileMenuOpen" class="menu-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
              <svg v-else class="menu-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Menú Desplegable (Mobile) -->
      <transition name="slide-down">
        <div v-show="isMobileMenuOpen" class="mobile-menu-dropdown">
          <div class="mobile-link-container">
            <a href="#" class="mobile-link">Pokédex</a>
            <a href="#" class="mobile-link">Regiones</a>
            <a href="#" class="mobile-link">Combates</a>
            <a href="#" class="mobile-link">Tienda</a>
            
            <button class="mobile-cta-button">
              Ir a mi Equipo
            </button>
          </div>
        </div>
      </transition>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue';

// Estado reactivo para el menú móvil
const isMobileMenuOpen = ref(false);
</script>

<style scoped>
/* Colores clave */
:root {
  --color-primary-dark: #0A2647; /* Azul oscuro del botón */
  --color-primary-blue: #2563EB; /* Azul de énfasis/enlaces */
  --color-pokeball-red: #DC2626;
  --color-light-blue-bg: #EFF6FF; /* Fondo superior sutil */
  --color-text-default: #4B5563; /* Gris oscuro para texto */
}

/* 1. Estilos del Contenedor Principal */
.header-container {
  width: 100%;
}

/* 2. Barra Superior Sutil */
.top-bar {
  width: 100%;
  background-color: var(--color-light-blue-bg);
  border-bottom: 1px solid #DBEAFE;
  padding: 4px 0;
  display: flex;
  justify-content: center;
}

.top-bar-text {
  font-size: 0.75rem; /* 12px */
  color: #1E40AF; /* Azul más oscuro */
  font-weight: 500;
  letter-spacing: 0.05em;
}

/* 3. Barra de Navegación Principal */
.navbar {
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  background-color: white; /* Fondo blanco */
  border-bottom: 1px solid #E5E7EB;
}

.navbar-content {
  max-width: 1280px; /* Ancho máximo de escritorio */
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}

.navbar-inner-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px; /* Altura fija de 16 (4rem) */
}

/* 4. Logo y Título */
.logo-area {
  display: flex;
  align-items: center;
  gap: 8px; /* space-x-2 */
}

.pokeball-icon-wrapper {
  padding: 4px;
  border-radius: 9999px; /* fully rounded */
  background-color: var(--color-pokeball-red);
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}

.pokeball-svg {
  width: 16px;
  height: 16px;
}

.app-title {
  display: flex;
  align-items: flex-end;
  user-select: none;
}

.app-title-dark {
  font-size: 1.5rem; /* 24px */
  font-weight: 900; /* Extra bold/black */
  margin-right: 4px; /* mr-1 */
  color: var(--color-primary-dark);
}

.app-title-light {
  font-size: 1.5rem;
  font-weight: 300; /* light */
  color: var(--color-primary-blue);
}

/* 5. Enlaces de Navegación (Desktop) */
.nav-links-desktop {
  display: none; /* Oculto por defecto */
  align-items: center;
  gap: 24px; /* space-x-6 */
}

@media (min-width: 768px) {
  .nav-links-desktop {
    display: flex; /* Mostrar en escritorio (md:flex) */
  }
}

.nav-link {
  display: flex;
  align-items: center;
  color: var(--color-text-default);
  text-decoration: none;
  padding: 8px 0;
  white-space: nowrap;
  transition: color 0.15s ease-in-out;
}

.nav-link:hover {
  color: var(--color-primary-blue);
}

.nav-link-content {
  display: flex;
  align-items: center;
}

.nav-icon {
  margin-right: 4px;
}

.nav-arrow {
  margin-left: 4px;
}

/* 6. Botón Destacado (CTA) */
.cta-button {
  margin-left: 24px;
  padding: 8px 16px;
  font-weight: 600;
  color: white;
  border-radius: 6px;
  transition: opacity 0.3s ease-in-out;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  background-color: var(--color-primary-dark);
  white-space: nowrap;
  cursor: pointer;
  border: none;
}

.cta-button:hover {
  opacity: 0.9;
}

/* 7. Botón de Menú Móvil */
.mobile-menu-toggle-area {
  display: flex;
  align-items: center;
}

@media (min-width: 768px) {
  .mobile-menu-toggle-area {
    display: none; /* Ocultar en escritorio (md:hidden) */
  }
}

.mobile-menu-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 6px;
  color: #9CA3AF; /* Gris 400 */
  background-color: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.15s ease-in-out;
}

.mobile-menu-button:hover {
  color: #6B7280; /* Gris 500 */
  background-color: #F9FAFB; /* Gris 100 */
}

.menu-icon {
  width: 24px;
  height: 24px;
}

/* 8. Menú Desplegable Móvil */
.mobile-menu-dropdown {
  padding: 8px 16px 12px;
  border-top: 1px solid #F3F4F6;
}

@media (min-width: 768px) {
  .mobile-menu-dropdown {
    display: none; /* Ocultar en escritorio */
  }
}

.mobile-link-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mobile-link {
  display: block;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text-default);
  text-decoration: none;
  transition: all 0.15s ease-in-out;
}

.mobile-link:hover {
  background-color: #F9FAFB; /* Gris 50 */
  color: var(--color-primary-blue);
}

.mobile-cta-button {
  margin-top: 16px;
  width: 100%;
  padding: 8px 12px;
  font-weight: 600;
  color: white;
  border-radius: 6px;
  background-color: var(--color-primary-dark);
  transition: opacity 0.3s ease-in-out;
  cursor: pointer;
  border: none;
}

.mobile-cta-button:hover {
  opacity: 0.9;
}

/* Transición para el menú desplegable */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease-out;
  max-height: 200px;
  overflow: hidden;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

.cta-button {
    background-color: #fdd653;
    color: #000000;
}

</style>
