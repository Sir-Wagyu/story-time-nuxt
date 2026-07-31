// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
   compatibilityDate: "2025-07-15",
   devtools: { enabled: true },
   css: ["~/assets/css/main.scss"],
   modules: ["nuxt-lucide-icons", "nuxt-swiper"],
   postcss: {
      plugins: {
         "postcss-px-to-viewport-8-plugin": {
            viewportWidth: 1920,
            unitPrecision: 5,
            viewportUnit: "vw",
            selectorBlackList: ["ignore-vw"],
            minPixelValue: 1,
            mediaQuery: false,
         },
      },
   },
});
