import Axios from "axios";

export default {
  loading: false,
  publicRuntimeConfig: {
    apiUrl: process.env.API_URL,
    baseUrl: process.env.BASE_URL,
  },
  static: {
    prefix: false
  },

  router: {
    middleware: ["auth", "redirect"],
  },
  generate: {
    fallback: true,
  },

  // server: {
  //   host: '0.0.0.0', // Listen on all network interfaces
  //   port: 3000,     // Set the port you prefer
  // },
  target: "static",
  ssr: false,
  head: {
    title: "Tagmarshal Dashboard",

    link: [

      { rel: "icon", type: "image/png", href: "/tagmarshal-icon.png" }, // Use PNG instead of ICO
      { rel: "shortcut icon", type: "image/png", href: "/tagmarshal-icon.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/tagmarshal-icon.png" }
    ],

    pwa: {
      icon: {
        source: "static/tagmarshal-icon.png", // Your source icon (512x512 recommended)
        fileName: "tagmarshal-icon.png", // Main favicon file
      },
      manifest: {
        name: "Tagmarshal Dashboard",
        short_name: "Tagmarshal",
        lang: "en",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#000000",
      },
    },

    meta: [
      { charset: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
      },
      { hid: "description", name: "description", content: "Tagmarshal - Golf Course Management" },
      { hid: "og:title", property: "og:title", content: "Tagmarshal Dashboard" },
      { hid: "og:description", property: "og:description", content: "Tagmarshal - Golf Course Management" },
      { hid: "og:type", property: "og:type", content: "website" },
      { hid: "og:url", property: "og:url", content: "https://tagmarshal.com" },
      { hid: "og:image", property: "og:image", content: "/tagmarshal-icon.png" },
      { name: "format-detection", content: "telephone=no" },
    ],
    script: [
      {
        src: "https://code.jquery.com/jquery-3.3.1.slim.min.js",
        type: "text/javascript",
      },
      {
        src: "https://code.highcharts.com/highcharts.js",
        body: true, // load the script in the body to avoid render-blocking
      },
      { src: "https://code.highcharts.com/modules/exporting.js", body: true },
      {
        src: "https://ajax.googleapis.com/ajax/libs/jqueryui/1.11.4/jquery-ui.min.js",
        type: "text/javascript",
      },
      // {
      //   src: "https://cdn.jsdelivr.net/npm/leaflet-rotatedmarker@0.2.0/leaflet.rotatedMarker.min.js",
      //   type: "text/javascript",
      // },
      // {
      //   src: "https://unpkg.com/leaflet-rotatedmarker/leaflet.rotatedMarker.js",
      //   body: true,
      // },
      // gtag.js integrate
      {
        hid: 'gtag',
        src: "https://www.googletagmanager.com/gtag/js?id=G-1MMJQ4VDCY",
        async: true
      },
      {
        hid: 'gtag-init',
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-1MMJQ4VDCY');
        `,
        type: 'text/javascript',
        charset: 'utf-8'
      }
    ],
    __dangerouslyDisableSanitizersByTagID: {
      'gtag-init': ['innerHTML']
    }
  },
  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '@/assests/css/datepicker.css',
    "element-ui/lib/theme-chalk/index.css",
    "cxlt-vue2-toastr/dist/css/cxlt-vue2-toastr.css",
    '@fortawesome/fontawesome-svg-core/styles.css',
    '@/assests/css/usermanagement.css',
    '@/assests/css/2way-messages.css',
    '@/assests/css/alerts.css',
    '@/assests/css/caddie.css',
    '@/assests/css/datepicker.css',
    '@/assests/css/devicetracker.css',
    '@/assests/css/geofence.css',
    '@/assests/css/geofencebearches.css',
    '@/assests/css/golfgenius.css',
    '@/assests/css/interactions.css',
    '@/assests/css/main-menu.css',
    '@/assests/css/map-dashboard.css',
    '@/assests/css/mobile-menu.css',
    '@/assests/css/modal.css',
    '@/assests/css/profilesettings.css',
    '@/assests/css/roundreport.css',
    '@/assests/css/sidebar-module.css',
    '@/assests/css/sign-forms.css',
    '@/assests/css/teetime.css',
    '@/assests/css/timing-schedule.css',
    '@/assests/css/trackmap.css',
    '@/assests/css/usermanagement.css',
    '@/assests/css/variablegoaltimes.css',
    '@/assests/css/vue-toaster.css',
  ],
  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    { src: '~/plugins/v-calendar.js', mode: 'client' },
    "@/plugins/element-ui",
    "@/plugins/color-code",
    "@/plugins/axios",
    "@plugins/toastr",
    "@/plugins/color-code",
    "@/plugins/vue-toastify.js",
    "@/plugins/clickaway.js",
    "@/plugins/click-outside.js",
    "@/plugins/eventBus.js",
    '@/plugins/fontawesome.js',
    { src: '~/plugins/vue-quill-editor.js', ssr: false },
    { src: '~/plugins/zoho.js', mode: 'client' }
  ],
  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,
  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [],
  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/pwa
    "@nuxtjs/pwa",
    // https://dev.auth.nuxtjs.org/
    "@nuxtjs/auth-next",
    //nuxt
    "@nuxt/components",
    "nuxt-lodash",
    // https://go.nuxtjs.dev/axios
    "@nuxtjs/axios",
  ],

  axios: {
    retry: { retries: 1 },
    credentials: true,
    debug: false,
    baseURL: process.env.API_URL,
  },
  auth: {
    localStorage: true,
    strategies: {
      laravelSanctum: {
        provider: "laravel/sanctum",
        url: process.env.API_URL,
        endpoints: {
          login: { url: "/login", method: "post" },
          logout: { url: "/logout", method: "post" },
          user: { url: "/user", method: "get" },
        },
        user: {
          property: false,
          autoFetch: false,
        },
        token: {
          property: false,
          autoFetch: false,
        },
      },
    },
    redirect: {
      login: "/login",
      logout: "/login",
      home: "/mainmenu",
    },
  },
  // PWA module configuration: https://go.nuxtjs.dev/pwa
  pwa: {
    manifest: {
      lang: "en",
    },
  },
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    transpile: [/^element-ui/],
  },
};
