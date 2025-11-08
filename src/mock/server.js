import { createServer } from "miragejs";

export function makeServer({ environment = "development" } = {}) {
  let server = createServer({
    environment,

    routes() {
      this.namespace = "api";
      this.get("/shipment", () => {
        return [
          {
            id: 1,
            origin: "Jakarta",
            destination: "Bandung",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truck",
          },
          {
            id: 2,
            origin: "Jakarta",
            destination: "Bali",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truck",
          },
          {
            id: 3,
            origin: "Jakarta",
            destination: "Surabaya",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truck",
          },
          {
            id: 4,
            origin: "Jakarta",
            destination: "Padang",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truck",
          },
          {
            id: 5,
            origin: "Jakarta",
            destination: "Bogor",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truckk",
          },
          {
            id: 6,
            origin: "Jakarta",
            destination: "Solo",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truck",
          },
          {
            id: 7,
            origin: "Jakarta",
            destination: "Jogja",
            status: "Not Assigned",
            transporter: null,
            vehicle: "Truck",
          },
        ];
      });
    },
  });

  return server;
}
