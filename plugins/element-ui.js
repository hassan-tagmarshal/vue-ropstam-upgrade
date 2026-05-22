import Vue from 'vue'
import Element from 'element-ui'
import locale from 'element-ui/lib/locale/lang/en'
import { BootstrapVue, IconsPlugin } from 'bootstrap-vue'

// Import Bootstrap and BootstrapVue CSS files (order is important)
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'

// Make BootstrapVue available throughout your project
Vue.use(BootstrapVue)

// Optionally install the BootstrapVue icon components plugin
Vue.use(IconsPlugin)

// Importing v-select
import vSelect from 'vue-select'
import 'vue-select/dist/vue-select.css'
Vue.use(Element, { locale })

//  Importing Donut Chart
import Donut from 'vue-css-donut-chart'
import 'vue-css-donut-chart/dist/vcdonut.css'
Vue.use(Donut)

// Importing Bar Chart
import BarChart from 'vue-bar-chart'
Vue.use(BarChart)

import movable from 'v-movable'
Vue.use(movable)

// Vue Toggle Button
import ToggleButton from 'vue-js-toggle-button'
Vue.use(ToggleButton)

// Importing Sidebar Carousel
import VueCarousel from 'vue-carousel'
Vue.use(VueCarousel)

// Importing Country Code Picker
import VueCountryCode from 'vue-country-code'
Vue.use(VueCountryCode)

// Importing Vue-Leaflet for Map Zoom and marker
import { LMap, LTileLayer, LMarker } from 'vue2-leaflet'

Vue.component('l-map', LMap)
Vue.component('l-tile-layer', LTileLayer)
Vue.component('l-marker', LMarker)

// Leaflet Moving Markers
import LMovingMarker from 'vue2-leaflet-movingmarker'
Vue.component('l-moving-marker', LMovingMarker)

// Screeb Resize Observer
import VueResizeObserver from 'vue-resize-observer'
Vue.use(VueResizeObserver)
