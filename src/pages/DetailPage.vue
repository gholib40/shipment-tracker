<script setup>
import { useRoute, useRouter } from "vue-router";
import { useShipmentStore } from "../store/useShipmentStore";
import { computed, ref, watch, onMounted } from "vue";
import backIcon from "../assets/back.svg";

const route = useRoute();
const router = useRouter();
const id = Number(route.params.id);
const shipmentStore = useShipmentStore();
const selectedTransporter = ref(null);
const showFeedback = ref(false);
const feedbackText = ref("");
const feedbackStyle = ref("");

onMounted(async () => {
  if (!shipmentStore.shipments.length) {
    await shipmentStore.fetchShipment();
  }

  if (shipment.value) {
    selectedTransporter.value = shipment.value.transporter;
  }
});

const shipment = computed(() =>
  shipmentStore.shipments.find((u) => u.id === id)
);

watch(shipment, (newVal) => {
  if (newVal) {
    selectedTransporter.value = newVal.transporter || "";
  }
});

const handleTransporterChange = () => {
  shipmentStore.updateShipmentTransporter(id, selectedTransporter.value);
  showFeedback.value = true;
  if (!selectedTransporter.value) {
    feedbackText.value = "Transporter reset / Not Assigned";
    feedbackStyle.value =
      "text-red-600 transition-all duration-500 ease-out transform opacity-1 scale-95 animate-[pulse_.4s_ease-out]";
  } else if (selectedTransporter.value === "SiCepat") {
    feedbackText.value =
      "This transporter is currently handling many shipments. Please choose another one.";
    feedbackStyle.value =
      "text-red-600 transition-all duration-500 ease-out transform opacity-1 scale-95 animate-[pulse_.4s_ease-out]";
  } else {
    feedbackText.value = `Transporter updated to ${selectedTransporter.value}`;
    feedbackStyle.value =
      "text-green-600 transition-all duration-500 ease-out transform opacity-1 scale-95 animate-[pulse_.4s_ease-out]";
  }

  setTimeout(() => {
    showFeedback.value = false;
  }, 3000);
  console.log(selectedTransporter.value);
};

const goHome = () => router.go(-1);
</script>

<template>
  <div
    v-if="shipment"
    class="flex flex-col space-x-5 h-screen items-center justify-center font-mono font-bold"
  >
    <div class="hover:bg-red-600 rounded-3xl" @click="goHome">
      <img :src="backIcon" class="h-[80px]" />
    </div>

    <div
      class="flex flex-col space-y-3 md:flex-row md:space-y-0 md:space-x-3 xl:space-x-4 xl:mt-4"
    >
      <div
        class="bg-[#303030] shadow-[0_4px_8px_rgba(0,0,0,0.4)] xl:w-[350px] xl:h-[180px] md:w-[250px] md:h-[150px] w-[190px] h-[210px] flex flex-col justify-center place-items-center space-y-1 text-[#BDBDBD] text-center"
      >
        <h1 class="text-xl">Transporter</h1>
        <p
          v-if="
            shipment.transporter === null || shipment.transporter === 'SiCepat'
          "
          class="text-red-600"
        >
          Not Assigned
        </p>
        <p v-else-if="shipment.transporter" class="text-green-600">
          {{ shipment.status }}
        </p>
        <select
          class="text-[#242424]"
          v-model="selectedTransporter"
          @change="handleTransporterChange"
          :disabled="showFeedback"
        >
          <option :value="null">Select Transporter</option>
          <option value="SiCepat">Si Cepat</option>
          <option value="JNE">JNE</option>
          <option value="J&T">J&T</option>
          <option value="Pos Indonesia">Pos Indonesia</option>
        </select>
        <p v-if="showFeedback" :class="feedbackStyle">
          {{ feedbackText }}
        </p>
      </div>

      <div
        class="bg-[#303030] shadow-[0_4px_8px_rgba(0,0,0,0.4)] xl:w-[350px] xl:h-[180px] md:w-[250px] md:h-[150px] w-[190px] h-[180px] flex flex-col justify-center place-items-center space-y-1 text-[#BDBDBD]"
      >
        <h1 class="text-xl">Route</h1>
        <p>{{ shipment.origin }} To {{ shipment.destination }}</p>
      </div>

      <div
        class="bg-[#303030] shadow-[0_4px_8px_rgba(0,0,0,0.4)] xl:w-[350px] xl:h-[180px] md:w-[250px] md:h-[150px] w-[190px] h-[180px] flex flex-col justify-center place-items-center space-y-1 text-[#BDBDBD]"
      >
        <h1 class="text-xl">Vehicle</h1>
        <p>{{ shipment.vehicle }}</p>
      </div>
    </div>
  </div>

  <div v-else class="text-center text-white mt-10">Loading data...</div>
</template>
