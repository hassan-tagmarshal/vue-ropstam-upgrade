<template>
  <div class="main-menu" ref="mainmenu">
    <el-container class="container-main-menu">
      <el-header>
        <HeaderTee @sideBarToggle=";((isShow = !isShow), (isSideBar = false), (isGaptime = false)), hideWidgets()" />
      </el-header>
      <div class="vertical-navbar">
        <Transition duration="100" name="bounce">
          <SideBar class="main-display-item" v-if="isShow" />
        </Transition>
        <!-- <MobileMenu /> -->
      </div>
      <el-main class="main-menu-head">
        <div class="flexbox">
          <div class="main-menu-content">
            <!-- <img src="../assests/icons/map-min.png" alt="" class="img-map" width="400" height="400"> -->
            <Map @mapClicked="mapClicked" @getRoundDetails="getRoundDetails" @activeRounds="passActiveRounds" />
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import WidgetsModal from '../components/map-dashboard/WidgetsModalold.vue'
import HeaderTee from '../components/header/HeaderTee.vue'
import SideBar from '../components/main-menu/SideBar.vue'
import MobileMenu from '../components/main-menu/mobile-menu.vue'
import Map from '../components/geofence-settings/geofence-map.vue'
import Goals from '../components/map-dashboard/Goals.vue'
import DailyInfo from '../components/map-dashboard/DailyInfo.vue'
import TimeSchedule from '../components/map-dashboard/TimeSchedule.vue'
import '../assests/css/main-menu.css'
import SideBarDraggable from '~/components/sidebar-module/SidebarDrag/SideBarDraggable.vue'
import SideBarDrag from '~/components/sidebar-module/SidebarDrag/SideBarDrag.vue'
import { reactive, ref } from 'vue'
import { mapMutations, mapActions, mapGetters } from 'vuex'
import Table from '../components/map-dashboard/Table.vue'

export default {
  mounted() {
    this.$store.dispatch('tagSideBar/toggleDragableCards', this.toggleCard)
    this.$store.dispatch('tagSideBar/setMarshalNoteTemplates')
    const vm = this;
    window.onload = function() {
    if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
        }
    }
    if(this.LocalData == false){
      this.$store.commit('mapDashboard/commitAllowLocalSidebarData',false);
    }
  },
  created() {},
  watch: {
    getMapWidgets: {
      handler(newValue, oldValue) {
        if (newValue) {
          this.handleCardClick('timeId')
          this.handleCardClick('dailyInfoId')
          this.handleCardClick('goalId')

          // $('.cloned-card').removeClass('hidden');
        } else if (oldValue) {
          this.destroyCard('timeId')
          this.destroyCard('dailyInfoId')
          this.destroyCard('goalId')
        }
      },
    },
  },
  computed: {
    ...mapGetters('mapDashboard', ['getMapWidgets']),
    ...mapGetters('tagSideBar', ['getRoundId', 'getCloseWidget']),
  },
  data: () => ({
    LocalData : true,
    activeRoundsData: ref([]),
    moveableCounter: 0,
    props: ['id'],
    status: '',
    isLoading: false,
    isShow: false,
    isGaptime: true,
    isSideBar: false,
    playerData: null,
    showDraggablesDiv: true,
    hideDraggablesDiv: false,
    clonedCard: null,
    initialCardPositions: {},
    cardPositions: [],
    cardPositionsAfterDrag: [],

    cardFlags: {
      goalId: false,
      dailyInfoId: false,
      timeId: false,
    },
    positionChanged: false,
    toggleCard: reactive({
      BarChart: true,
      RoundInformationWidget: true,
      PlayerTeetimeSelect: true,
      PlayerTimesWidget: true,
      PlayerAssistanceWidget: true,
      PremiumRoundWidget: true,
      PremiumHoleTimes: true,
      RoundControlWidget: true,
      DeviceInformation: true,
      ControlRoundWidget: true,
      PlayerTimesManualWidget: true,
    }),
  }),

  components: {
    HeaderTee,
    SideBar,
    SideBarDraggable,
    SideBarDrag,
    Map,
    Goals,
    DailyInfo,
    TimeSchedule,
    MobileMenu,
    WidgetsModal,
    Table,
  },
  methods: {
    ...mapMutations('tagSideBar', ['setPlayerData', 'setRoundId', 'setPlayerAndTeetimeCard', 'setCloseWidget']),
    ...mapActions('tagSideBar', ['teetimesByRoundID']),
    ...mapGetters('tagSideBar', ['getTeetimesByRoundID', 'getPlayerData', 'getCloseWidget']),
    ...mapMutations('mapDashboard', ['commitMapWidgets']),

    roundStartEvent() {
      // this.$emit("roundStart");
      // this.isSideBar= !this.isSideBar;
      // setTimeout(() => {
      //     this.isSideBar= !this.isSideBar;
      // }, 2000);
    },
    
    //--------------PASS ACTIVE ROUNDS DATA TO GAPTIME-MONITOR----------------
    passActiveRounds(data) {
      this.activeRoundsData = data
    },
    //--------------ON MAP CLICK-----------------
    mapClicked() {
      this.isSideBar = false
      this.isShow = false
      this.isGaptime = true
    },
    //---------------SETTING PLAYER DATA-------------
    async getRoundDetails(playerData) {
      if (playerData.roundId == undefined) {
        this.isSideBar = true
        this.isShow = false
        this.isGaptime = false
        await this.setRoundId(playerData.roundId)
        this.playerData = playerData
        await this.setPlayerData(playerData)
        // console.log("DATAP", this.getPlayerData())
      }
      if (this.getRoundId == playerData.roundId && this.isSideBar == true) {
        return
      } else {
        this.isSideBar = true
        this.isShow = false
        this.isGaptime = false
        await this.setRoundId(playerData.roundId)
        this.playerData = playerData
        await this.setPlayerData(playerData)
        // console.log("DATAP", this.getPlayerData())
      }
    },
    //--------------TOGGLE PLAYER AND TEETIMES------------
    async playerAndTeetimeCardShow() {
      if (this.getTeetimesByRoundID() != '') {
        await this.setPlayerAndTeetimeCard('assigned')
      } else {
        await this.setPlayerAndTeetimeCard('notAssigned')
      }
    },
    //--------------HIDE WIDGETS-----------------
    hideWidgets() {
      let status = this.getMapWidgets
      if (status == true) {
        this.commitMapWidgets(!status)
      } else {
        this.commitMapWidgets(status)
      }
    },
  },
}
</script>

<style>
.slide-fade-enter-active {
  transition: all 5s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(3, 0.3, 3, 0.3);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translatex(70px);
  opacity: 0;
}

.flexbox {
  display: flex;
  /* margin-bottom: 335px !important; */
  justify-content: space-between;
  width: 100%;
  justify-content: flex-end !important;
  overflow: hidden;
  margin: 0 auto;
  /* padding: 15px; */
}
.hidden-box {
  display: none !important;
}
.hide-draggables {
  display: none !important;
}


/* .ui-draggable{
  z-index: 1 !important
} */


.flexbox .table {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  /* max-width: 300px; */
  /* background-color: blue; */
  /* padding: 15px; */
}
.section-2 {
  background: #353535;
  box-shadow: 0px 0px 5px 5px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  z-index: 1;
  display: flex;
  position: absolute;
  top: 80px !important;
  height: 80vh;
  /* width: 650px; */
  padding: 10px;
  left: 440px;
  flex-direction: column;
  justify-content: space-between;
}
.section-2 .drop-goals {
  width: 650px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  position: relative;
}

.section-2 #dailyInfoId {
  width: 50% !important;
  border-radius: 15px;
  /* overflow: hidden; */
  /* position: relative; */
  position: absolute;
}
.section-1 {
  z-index: 1;
  position: absolute;
  height: 40vh;
  width: 650px;
  display: flex;
  top: 80px;
  left: 0;
}
.hideSection {
  visibility: hidden;
}
.hideWidgets {
  display: none;
}
.cloned-card.hidden {
  display: none;
}
/* .flexbox .table .site {
  padding: 15px 25px;
  background-color: brown;
  cursor: pointer;
  margin-bottom: 15px;
  } */
</style>
