import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   server: {
//     allowedHosts: ["c558-106-76-93-195.ngrok-free.app" ,"nextlyaerin-backend.onrender.com","3901-106-77-141-15.ngrok-free.app"],
//     host: "0.0.0.0", // Expose the server to all network interfaces
//     port: 5173, // Ensure it uses the correct port
//     // proxy: {
//     //   '/api': {
//     //     target: 'http://192.168.137.68:5000',  // Your backend server URL
//     //     changeOrigin: true,  // Adjusts the origin header to match the target
//     //     rewrite: (path) => path.replace(/^\/api/, ''),
//     //     secure:false  // Optionally remove '/api' from path
//     //   },
//     // },
//   },
// });

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    historyApiFallback: true,
  },
});