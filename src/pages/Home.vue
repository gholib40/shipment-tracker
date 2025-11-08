<script setup>
import { useShipmentStore } from "../store/useShipmentStore";
import router from "../router";

const shipmentStore = useShipmentStore();
</script>

<template>
  <div
    class="grid sm:grid-cols-3 grid-cols-2 place-items-center xl:gap-4 md:gap-2 gap-3 md:mt-20 mt-12 xl:mt-10 font-mono font-bold"
  >
    <div
      :class="`bg-[#303030] shadow-[0_4px_8px_rgba(0,0,0,0.4)] xl:w-[350px] xl:h-[180px] md:w-[250px] md:h-[150px] w-[190px] h-[180px] flex flex-col justify-center place-items-center space-y-1 text-[#BDBDBD] `"
      v-for="shipment in shipmentStore.shipments"
    >
      <p>Shipment ID: {{ shipment.id }}</p>
      <p>Origin: {{ shipment.origin }}</p>
      <p>Destination: {{ shipment.destination }}</p>
      <div class="flex flex-row space-x-1">
        <p>Status:</p>

        <p
          :class="`${
            shipment.status === 'Not Assigned'
              ? 'text-red-600'
              : 'text-green-600'
          } `"
        >
          {{ shipment.status }}
        </p>
      </div>

      <button
        @click="router.push(`detail/${shipment.id}`)"
        class="bg-[#00ADB5] w-[130px] xl:w-[130px] h-[30px] xl:h-[40px] hover:bg-[#00989E] hover:text-[#FFFFFF] rounded-md"
      >
        View Details
      </button>
    </div>
  </div>
</template>
