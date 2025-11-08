# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

# Shipment Tracker

## Project Structure

src/
├─ assets/ # SVG
├─ mock/ # mirageJs (server)
├─ pages/ # (Home, DetailPage)
├─ router/ # Vue Router setup
├─ store/ # Pinia stores (global state management)
├─ App.vue # Root component
├─ main.js # Entry point

## Steps to Run Locally

```bash
# Clone the repository
git clone https://github.com/gholib40/shipment-tracker.git
cd shipment-tracker

# Install dependencies
npm install

# Start the local development server
npm run dev
```

## Notes / Assumptions

-Semua data API dimock menggunakan MirageJS, jadi tidak perlu backend.

-Routing dinamis digunakan untuk DetailPage dengan parameter ID.

-Status shipment diperbarui secara real-time menggunakan interval simulasi.

-Pemilihan transporter di dropdown langsung mengupdate Pinia store.

-Responsif untuk mobile dan desktop menggunakan Tailwind CSS.

💡 Bonus Case
A. Real-time Update Simulation✅
B. Responsive Design✅
C. Unit Testing (Optional but Appreciated)❌
D. Form Validation✅
