<script setup>
import { onMounted, onUnmounted } from "vue";
import { useShipmentStore } from "./store/useShipmentStore";

const shipmentStore = useShipmentStore();
onMounted(() => {
  shipmentStore.fetchShipment();
  shipmentStore.startStatusSimulation();
});
onUnmounted(() => {
  shipmentStore.stopStatusSimulation();
});
</script>

<template>
  <router-view />
</template>
