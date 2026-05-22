<template>
  <div class="sidebar-module-main track-sidebar">
    <div class="trackmap-sidebar-side">
      <div class="sidebar-main-track">
        <el-row class="settings-round-row track-border-setting">
          <el-col :xs="20" :sm="20" :md="20" :lg="20" :xl="20">
            <p class="text-white trackmap-heading m-0">TRACKMAP</p>
            <img src="~@/assests/icons/arrow-map-dashboard.svg" class="trackmap-sidebar" />
          </el-col>
        </el-row>
        <SidebarHeader :tag-sidebar-header-data="tagSideBarHeaderData"/>
      </div>
      <main class="flexbox flex-track">
        <VueSlickCarousel v-bind="settings" :style="{ height: '100%' }" :options="slickOptions" :arrows="false" :dots="false" :vertical="true" :horizental="false">
          <template>
            <div class="card-drag-devices">
              <RoundInfo :player-data="playerData" class="pt-4" v-if="playerData"/>
            </div>
            <div class="card-drag-trackmap">
              <BarChart :hole-times-data="holeTimesData" class="mt-1" v-if="holeTimesData"/>
            </div>
            <div class="card-drag-trackmap">
              <PlayerAndTeetimes class="mt-1" :tee-time-data="teeTimeData"/>
            </div>
          </template>
        </VueSlickCarousel>
      </main>
    </div>
  </div>
</template>

<script>
import "@/assests/css/sidebar-module.css"
import "@/assests/css/trackmap.css"
import SidebarHeader from "~/components/shared-trackmap/widgets/SidebarHeader.vue";
import RoundInfo from "../../shared-trackmap/widgets/RoundInformation.vue";
import BarChart from "../../shared-trackmap/widgets/BarChart.vue";
import PlayerAndTeetimes from "~/components/shared-trackmap/widgets/PlayerAndTeeTime.vue";
import VueSlickCarousel from "vue-slick-carousel";
import { mapGetters } from "vuex";

export default {
  name: "sidebar",
  components: {
    PlayerAndTeetimes,
    SidebarHeader,
    RoundInfo,
    BarChart,
    VueSlickCarousel,
  },
  props: {
    roundId: String,
  },
  data() {
    return {
      tagSideBarHeaderData: null,
      playerData: null,
      holeTimesData: null,
      teeTimeData: null,
      slickOptions: {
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
        dotsClass: "slick-dots custom-dot-class",
        verticalSwiping: true,
        swipeToSlide: false,
      },
    };
  },
  computed: {
    getHost() {
      return this.$store.getters['shareRound/getHost']
    },
    getToken() {
      return this.$store.getters['shareRound/getToken']
    },
  },
  methods: {
    async tagSideBarHeader() {
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/tagSideBarHeader/${this.roundId}/true`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        this.tagSideBarHeaderData = response
      } catch (error) {
        console.error("FAILED REQUEST! Tag Side bar data", error)
      }
    },
    async getPlayerData() {
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/rounds/${this.roundId}/true`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        this.playerData = response
      } catch (error) {
        console.error("FAILED REQUEST! Player data", error)
      }
    },
    async getHoleTimes() {
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/rounds/${this.roundId}/holeTimes`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        this.holeTimesData = response
      } catch (error) {
        console.error("FAILED REQUEST! Hole times data", error)
      }
    },
    async getTeeTimeData() {
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/rounds/${this.roundId}/teeTime`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        if (response && typeof response == "object" && Object.keys(response).length > 0) {
          this.teeTimeData = response
        } else {
          this.teeTimeData = null
        }
      } catch (error) {
        console.error("FAILED REQUEST! Hole times data", error)
      }
    },
  },
  async mounted() {
    await this.tagSideBarHeader()
    await this.getPlayerData()
    await this.getHoleTimes()
    await this.getTeeTimeData()
  },
}
</script>

<style scoped>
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
