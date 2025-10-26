<script setup>
import { ref } from 'vue'
import HelloWorld from './components/HelloWorld.vue'
import PokeDetails from './components/PokeDetails.vue';
import PokeHeader from './components/PokeHeader.vue';
import PokeList from './components/PokeList.vue';
const age = ref(18)

function changeAge() {
  alert("asdasd");
  setTimeout(() => {
    this.age = 25
  }, 2000);
}
</script>

<template>
  <div class="poke-dashboard">
    <div class="opacity">
      <PokeHeader/>
      <PokeList/>
      <!-- <PokeDetails/> -->
    </div>

  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
.poke-dashboard {
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  background-image: url('../src/assets/poke-bg.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
}

.opacity {
  background-color: rgba(0, 0, 0, 0.205);  
  height: 100%;
}

</style>
