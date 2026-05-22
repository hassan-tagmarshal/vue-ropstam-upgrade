<template>
  <div class="sidebar-module-main track-sidebar" :class="{ trackmapHeight: collapse }">
    <!-- SideBar Draggable Start -->
    <div class="trackmap-sidebar-side">
      <div class="sidebar-main-track">
        <el-row class="settings-round-row track-border-setting">
          <el-col :xs="20" :sm="20" :md="20" :lg="20" :xl="20">
            <P class="text-white trackmap-heading m-0">TRACKMAP</P>
            <img src="~@/assests/icons/arrow-map-dashboard.svg" :class="{ trackmaparrow: collapse }" @click="trackmaparrow" class="trackmap-sidebar" />
          </el-col>
        </el-row>
        <SidebarHeader v-if="!collapse" :tagSidbarHeaderData="tagSidbarHeaderData" />
      </div>
      <main v-show="!collapse" class="flexbox flex-track">
        <VueSlickCarousel v-bind="settings" :style="{ height: '100%' }" :options="slickOptions" :arrows="false" :dots="false" :vertical="true" :horizental="false">
          <template>
            <div class="card-drag-trackmap">
              <RoundInfo :player-data="playerData" class="pt-4" />
            </div>
            <div class="card-drag-trackmap">
              <BarChart :player-data="playerData" :holeTimesData="holeTimesData" class="mt-1" />
            </div>

            <div class="card-drag-trackmap">
              <PlayerAndTeetimes class="mt-1" />
            </div>
            <div class="card-drag-trackmap">
              <PlayerAssistance class="mt-1" />
            </div>
          </template>
        </VueSlickCarousel>
      </main>
      <!-- <main class="flexbox-drag" v-else>
            <SideBarDraggable />
        </main> -->
    </div>
    <!-- SideBar Draggable Ends -->
  </div>
</template>

<script>
import '@/assests/css/sidebar-module.css'
import '@/assests/css/trackmap.css'
import RoundInfo from '../../trackmap/widgets/RoundInfoWidget.vue'
import BarChart from '../../trackmap/widgets/trackmapBarChart.vue'
import SidebarHeader from '../../trackmap/widgets/SidebarHeader.vue'
// import BarChart from "../../charts/bar-chart.vue";
import VueSlickCarousel from 'vue-slick-carousel'
import PlayerAndTeetimes from '../widgets/PlayerAndTeetimes.vue'
import PlayerAssistance from '../widgets/PlayerAssistance.vue'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapGetters('tagSideBar', ['getRoundInformation']),
    getRoundId() {
      return this.$route.params.id ? this.$route.params.id : ''
    },
  },
  async mounted() {
    require('@/assests/css/trackmap.css')
    this.setSideBar()
    await this.getHoleTimes()
    await this.tagSideBarHeader()
    await this.getPlayerData()
    await this.$store.dispatch('tagSideBar/setRoundInformation')
  },
  data() {
    return {
      holeTimesData: '',
      tagSidbarHeaderData: '',
      collapse: false,
      playerData: [],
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
    ...mapActions('tagSideBar', ['setRoundInformation']),
    //--------------set Side bar according to the screen----------------------
    setSideBar() {
      const windowWidth = window.innerWidth
      if (windowWidth <= 576) this.collapse = true
    },

    getPlayerData() {
      this.playerData = this.getRoundInformation
      return
    },

    trackmaparrow() {
      this.collapse = !this.collapse
    },
    //--------------Hole Times By Round ID----------------------
    async getHoleTimes() {
      let id = this.getRoundId
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/holeTimesByRoundId/${id}`)
        this.holeTimesData = res
      } catch (error) {}
    },
    //-----------------Tag SideBar Header------------------------
    async tagSideBarHeader() {
      let id = this.getRoundId
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/tagSideBarHeader/${id}/true`)
        this.tagSidbarHeaderData = res
      } catch (error) {}
    },
  },
  components: {
    RoundInfo,
    BarChart,
    SidebarHeader,
    PlayerAndTeetimes,
    PlayerAssistance,
    VueSlickCarousel,
  },
}
</script>
<style>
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
