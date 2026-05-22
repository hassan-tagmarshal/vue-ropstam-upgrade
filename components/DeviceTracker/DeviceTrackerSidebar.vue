<template>
  <div class="sidebar-module-main track-sidebar" :class="{ trackmapHeight: collapse }">
    <!-- SideBar Draggable Start -->
    <div class="trackmap-sidebar-side">
      <div class="device-sidebar">
        <el-row class="settings-round-row track-border-setting">
          <el-col :xs="20" :sm="20" :md="20" :lg="20" :xl="20">
            <P class="text-white trackmap-heading m-0">DEVICE TRACKER</P>
            <img src="~@/assests/icons/close.svg" :class="{ trackmaparrow: collapse }" @click="trackmaparrow" class="trackmap-sidebar" />
          </el-col>
        </el-row>
        <div class="calender-device-container">
          <Calender class="calender-device" />
        </div>
      </div>
      <p></p>
      <main v-if="!collapse" class="flexbox flex-device">
        <div class="scrollable-content">
          <VueSlickCarousel v-bind="settings" :style="{ height: '100%' }" :options="slickOptions" :arrows="false" :dots="false" :vertical="true" :horizental="false">
            <template>
              <div class="card-drag-devices">
                <Marshals :marshals="marshals" class="pt-4" />
              </div>
              <div class="card-drag-devices">
                <Food :foodsBeverages="FoodBeverages" class="mt-1" />
              </div>
              <div class="card-drag-devices">
                <Superintendent :superintendents="superintendents" class="mt-1" />
              </div>
              <div class="card-drag-devices">
                <PlayerDevices :players="players" @setPlayerDevices="setPlayerDevices" class="mt-1" />
              </div>
            </template>
          </VueSlickCarousel>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import '@/assests/css/sidebar-module.css'
import '@/assests/css/trackmap.css'
import '@/assests/css/devicetracker.css'
import Marshals from './Marshals.vue'
import Food from './FoodBeverage.vue'
import Superintendent from './Superintendent.vue'
import PlayerDevices from './PlayerDevices.vue'
import Calender from './Calender.vue'
import VueSlickCarousel from 'vue-slick-carousel'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'

export default {
  props: {
    groupedTrackerDevices: {
      type: Object,
      default: null,
    },
  },
  watch: {
    groupedTrackerDevices: {
      handler(newValue, oldValue) {},
    },
  },
  computed: {
    marshals() {
      let marshalDevices = ''
      this.groupedTrackerDevices != null
        ? this.groupedTrackerDevices.map((item) => {
            if (item.groupName == 'Marshal') {
              marshalDevices = item
            }
          })
        : ''
      return marshalDevices
    },
    superintendents() {
      let superintendentDevices = ''
      this.groupedTrackerDevices != null
        ? this.groupedTrackerDevices.map((item) => {
            if (item.groupName == 'Superintendent') {
              superintendentDevices = item
            }
          })
        : ''
      return superintendentDevices
    },
    FoodBeverages() {
      let FoodBeveragesDevices = ''
      this.groupedTrackerDevices != null
        ? this.groupedTrackerDevices.map((item) => {
            if (item.groupName == 'Food & Beverages') {
              FoodBeveragesDevices = item
            }
          })
        : ''
      return FoodBeveragesDevices
    },
    players() {
      let playersDevices = ''
      this.groupedTrackerDevices != null
        ? this.groupedTrackerDevices.map((item) => {
            if (item.groupName == 'Player Devices') {
              playersDevices = item
            }
          })
        : ''
      return playersDevices
    },
  },
  mounted() {},
  data() {
    return {
      collapse: false,
      slickOptions: {
        // other options
        multiple: true,
        vertical: true,
        dots: true,
        verticalSwiping: false,
        swipeToSlide: false,
      },
      settings: {
        dots: true,
        adaptiveHeight: true,
        arrows: false,
        touchMove: true,

        infinite: false,
        speed: 500,
        slidesToShow: 18,
        slidesToScroll: 18,
        initialSlide: 1,
        swipe: false,
        vertical: true,
        dotsClass: 'slick-dots custom-dot-class',
        verticalSwiping: true,
        swipeToSlide: false,
      },
    }
  },
  methods: {
    //--------------set Side bar according to the screen----------------------
    setSideBar() {
      const windowWidth = window.innerWidth
      if (windowWidth <= 576) this.collapse = true
    },
    setPlayerDevices(data) {
      this.$emit('setPlayerDevices', data)
    },
    trackmaparrow() {
      this.$store.dispatch('deviceTracker/setOpenDeviceTracker', false)
      this.collapse = !this.collapse
      
      if (!this.collapse) {
        this.$emit('device-tracker-closed')
        
        const tagSidebarStore = this.$store.state.tagSideBar
        if (tagSidebarStore && tagSidebarStore.roundId) {
          this.$store.dispatch('tagSideBar/show', {
            url: '/dashboard/roundInfoByRoundId',
            id: tagSidebarStore.roundId,
            type: 'roundInfo'
          })
          
          const payload = {
            url: '/dashboard/getActiveTag',
            type: 'setPlayerTeeTime'
          }
          this.$store.dispatch('tagSideBar/index', payload)
        }
      }
    },
  },
  components: {
    Marshals,
    Food,
    Superintendent,
    PlayerDevices,
    Calender,
    VueSlickCarousel,
  },
}
</script>
<style>
/* .scrollable-content {
  overflow-y: auto; 
 
} */
.trackmapHeight {
  height: 16vh !important;
}
.slick-slider {
  height: -webkit-fill-available !important;
  width: -webkit-fill-available !important;
}
.slick-slider .slick-list {
  overflow-x: hidden !important;
}
</style>
