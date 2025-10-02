import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

// import { defineConfig } from "vite";
// import { VitePWA } from "vite-plugin-pwa";
// import fs from "fs";
// export default defineConfig({
//   plugins: [
//     VitePWA({
//       registerType: "autoUpdate",
//       manifest: {
//         name: "My App",
//         short_name: "App",
//         start_url: "/", // app starting point, you can put any path from you app there like: ‘/login’ or ‘/dashbord’
//         display: "standalone",
//         background_color: "#ffffff",
//         theme_color: "#317EFB",

//         icons: [
//           { src: "/icons/icon-48x48.png", sizes: "48x48", type: "image/png" },
//           {
//             src: "/icons/icon-192x192.png",
//             sizes: "192x192",
//             type: "image/png",
//           },
//           {
//             src: "/icons/icon-512x512.png",
//             sizes: "512x512",
//             type: "image/png",
//           },
//         ],
//       },

//       workbox: {
//         runtimeCaching: [
//           {
//             urlPattern: /.*\.js/,
//             handler: "NetworkFirst",
//           },
//           {
//             urlPattern: /.*\.css/,
//             handler: "NetworkFirst",
//           },
//           {
//             urlPattern: /.*\.html/,
//             handler: "NetworkFirst",
//           },
//           {
//             urlPattern: /.*\.(png|jpg|jpeg|svg|ico)/,
//             handler: "CacheFirst",
//           },
//         ],
//       },
//     }),
//   ],

//   server: {
//     https: {
//       key: fs.readFileSync("./cert/localhost.key"),
//       cert: fs.readFileSync("./cert/localhost.crt"),
//     },
//     host: "localhost",
//     port: 5173,
//   },
// });
