<template>
  <div class="center-container">
    <CrmLicense />
  </div>
</template>

<script setup lang="ts">
import CrmLicense from './components/CrmLicense.vue';

// import CrmVehicle from './components/CrmVehicle.vue'

</script>

<style scoped>
.center-container {
  width: 100vw;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background: #f7f8fa;
  box-sizing: border-box;
  padding: 32px 8px 0 8px;
}

.center-container > * {
  width: 100%;
  max-width: 600px;
}
</style>
