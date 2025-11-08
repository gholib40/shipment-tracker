import { defineStore } from "pinia";

export const useShipmentStore = defineStore("shipment", {
  state: () => ({
    shipments: [],
  }),
  actions: {
    async fetchShipment() {
      try {
        const res = await fetch("/api/shipment");
        const data = await res.json();
        this.shipments = data;
      } catch (err) {
        console.log(err.message);
      }
    },

    updateShipmentTransporter(id, transporter) {
      const shipment = this.shipments.find((s) => s.id === id);
      if (shipment) {
        shipment.transporter = transporter;
        if (
          !transporter ||
          transporter === "null" ||
          transporter === "SiCepat"
        ) {
          shipment.status = "Not Assigned";
        } else {
          shipment.status = "Assigned";
        }
      }
    },
    startStatusSimulation() {
      if (this.statusInterval) return;

      this.statusInterval = setInterval(() => {
        this.shipments.forEach((shipment) => {
          if (shipment.status === "Assigned") {
            shipment.status = "Delivered";
            console.log(`Shipment ${shipment.id} delivered`);
          }
        });
      }, 5000);
    },
    stopStatusSimulation() {
      clearInterval(this.statusInterval);
      this.statusInterval = null;
    },
  },
});
