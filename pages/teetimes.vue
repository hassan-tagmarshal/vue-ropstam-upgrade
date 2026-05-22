<template>
  <div class="teetime-main">
    <!-- Page Header Start -->
    <HeaderTee @sideBarToggle="isShow = !isShow" />
    <!-- Page Header End -->

    <div class="vertical-navbar">
      <Transition duration="100" name="bounce">
        <SideBar class="main-display-item" v-if="isShow" ref="sidebar" @sidebarCollapsed="sidebarCollapsedHandler"
          @notSidebarCollapsed="sidebarNotCollapsedHandler" />
      </Transition>
      <!-- Breadcrumb  Start -->

      <b-container class="bv-example-row contain-teetime" fluid :class="{ 'hidden-on-small-screen': isMainMenuHidde }">
        <!-- {{ getSelectedDate }} -->
        <template v-if="getSelectedHole.hole.name == 'Shotgun'">
          <BreadCrumb shotgun="isShotgun" />
        </template>
        <template v-else>
          <BreadCrumb />
        </template>
        <!-- Breadcrumb  End -->
        <!-- Cards TreeTimes  Start -->
        <b-row class="align-items-center center-theme" :class="{ 'teetime-cards-grid': !isShotgunAndValidTime }">
          <template v-if="isShotgunAndValidTime && shotgunTime == ''">
            <b-col md="12" lg="12" sm="12" class="">
              <ShotGunFilters @shotgunTypeSelected="handleShotgunTypeSelection" class="child-display3"
                ref="shotgunFilters" />
            </b-col>
          </template>
          <template v-else>
            <b-col class="col-items-tee" v-if="getTeetimeSetup">
              <CardTeeTimesProps
                :teetimeSetup="getTeetimeSetup"
                :card-head="textcard1"
                :card-subhead="subhead1"
                :card-options="cardoption1"
                class="child-display"
                imgIcon="imgIcon"
              />
            </b-col>
            <b-col  class="col-items-tee" v-if="getTeetimeSetup.provider != null" >
              <CardTeeTimesProps 
                :teetimeSetup="getTeetimeSetup" 
                :card-head="textcard2" 
                :card-subhead="subhead2"
                :card-option="getTeetimeSetup.provider" 
                :button-text="buttontext" class="child-display2"
                imgIcon="imgIcon" />
            </b-col>
            <b-col class="col-items-tee" v-if="getIfCourseUsingProvider.status == false">
              <CardTeeTimesProps 
                :teetimeSetup="getTeetimeSetup" 
                :card-head="textcard3" 
                :card-subhead="subhead3"
                :card-options="cardoption3" 
                :buttonTextCSV="buttonTextCSV" class="child-display3" />
            </b-col>
            <b-col class="col-items-tee-data-directory p-0 items-right-directory">
              <div class="card text-white card-bg mb-3" style="height: 100px">

                <div class="card-body d-flex flex-column gap-2">
                  <div class="card-header text-nowrap px-0">Display Settings</div>

                  <div class="d-flex card-subhead display-button">

                    <b-button variant="success" class="text-nowrap" @click="openDisplayDialogue = !openDisplayDialogue">
                      <img :src="notepadIcon" />
                      Adjust
                    </b-button>

                  </div>

                </div>
              </div>
            </b-col>
            <!-- <b-col md="12" lg="4" xl="2" sm="12" class="col-items-tee-caddie">
              <div class="card text-white card-bg mb-3" style="height: 100px">
                <div class="card-header mt-1">Display</div>
                <div class="card-body">
                  <div class="justify-content-between d-flex card-subhead">
                  </div>
                  <div>
                    <b-container fluid>
                      <b-row class="justify-content-between mt-1 mb-3">
                        <b-col md="12" lg="6" xs="12" xl="6" sm="12" cols="12" class="p-0">
                          <div class="d-flex align-items-center border-caddie caddie-switch-width">
                            <b-col md="6" lg="6" xs="6" xl="6" sm="6" class="">
                              <div class="caddie-card-title">
                                <p class="p-0 m-0">Caddies</p>
                                <span> Show/Hide</span>
                              </div>
                            </b-col>
                            <b-col md="6" xs="6" lg="6" xl="6" sm="6" class="switch-caddie-end"> -->
            <!-- Caddie Assign -->
            <!-- <label class="switch">
                                <input id="checkbox" type="checkbox" v-model="isCaddieVisible" @change="handleCaddieSwitchChange" />
                                <span class="slider round text-center">
                                  <span class="switch-button-tee-on">On</span>
                                  <span class="switch-button-tee-off">Off</span>
                                </span>
                              </label> -->
            <!-- ./Caddie Assign -->
            <!-- </b-col>
                          </div>
                        </b-col>
                        <b-col md="12" lg="6" xl="6" sm="12" xs="12" class="p-0">
                          <div class="d-flex align-items-center caddie-switch-width">
                            <b-col md="6" xs="6" lg="7" xl="7" sm="6" class="">
                              <div class="caddie-card-title">
                                <p class="p-0 m-0">Custom Fields</p>
                                <span> Show/Hide</span>
                              </div>
                            </b-col>
                            <b-col md="6" lg="5" xl="5" xs="6" sm="6" class="switch-caddie-end"> -->
            <!-- Caddie Assign -->
            <!-- <label class="switch">
                                <input id="checkbox" type="checkbox" v-model="isCustomVisible" @change="handleCustomFieldSwitchChange" />
                                <span class="slider round text-center">
                                  <span class="switch-button-tee-on">On</span>
                                  <span class="switch-button-tee-off">Off</span>
                                </span>
                              </label> -->
            <!-- ./Caddie Assign -->
            <!-- </b-col>
                          </div>
                        </b-col>
                      </b-row>
                    </b-container>
                  </div> -->
            <!-- End Sync Teetimes -->
            <!-- </div>
              </div>
            </b-col> -->

            <b-col class="col-items-tee-data-directory p-0">
              <div class="card text-white card-bg mb-3" style="height: 100px">

                <div class="card-body d-flex flex-column gap-2">
                  <div class="card-header text-nowrap px-0">Data Directory</div>

                  <div class="justify-content-between d-flex card-subhead">

                    <b-button variant="success" class="text-nowrap"
                      @click="openDataDirectoryDialogue = !openDataDirectoryDialogue">
                      <img :src="notepadIcon" />
                      Apply All
                    </b-button>

                  </div>

                </div>
              </div>
            </b-col>

            <b-col v-if="getTeetimeSetup.isTournamentCourse && getTeetimeSetup.midRoundDelayTime === null" class="col-items-tee-data-directory col-round-times p-0">
              <div class="card text-white card-bg mb-3" style="height: 100px">

                <div class="card-body d-flex flex-column gap-2">
                  <div class="card-header text-nowrap px-0">
                      Round Times
                  </div>

                  <div class="justify-content-between d-flex card-subhead">

                    <span @click="openPauseDialog('SchedulePause')" class="tagmarshal-green">
                      Schedule Pause
                    </span>

                    <b-button 
                      variant="success" 
                      class="text-nowrap"
                      @click="PauseRounds()"
                    >
                        <img :src="pauseIcon" />
                        Pause Now
                    </b-button>

                  </div>

                </div>
              </div>
            </b-col>

            <b-col v-if="getTeetimeSetup.isTournamentCourse && getTeetimeSetup.midRoundDelayTime" class="col-items-tee-data-directory col-round-times p-0">
              <div class="card text-white card-bg mb-3" style="height: 100px">

                <div class="card-body d-flex flex-column gap-2">
                  <div class="card-header text-nowrap px-0">
                      Round Paused
                  </div>

                  <div class="justify-content-between d-flex card-subhead">

                    <span @click=" openPauseDialog('scheduleRestart')" v-if="getTeetimeSetup.midRoundDelayTime" class="tagmarshal-green">
                      Schedule Restart Play
                    </span>
                    <b-button 
                      v-if="getTeetimeSetup.midRoundDelayTime" 
                      variant="success" 
                      class="text-nowrap"
                      @click="RestartPlay()"
                      >
                        Restart Play Now
                      
                    </b-button>

                  </div>

                </div>
              </div>
            </b-col>

            <b-col v-if="getTeetimeSetup.isTournamentCourse && getTeetimeSetup.midRoundDelayTime && getTeetimeSetup.midRoundRestartPlayTime === null" class="col-items-tee-data-directory col-round-times p-0">
              <div class="card text-white card-bg mb-3" style="height: 100px">

                <div class="card-body d-flex flex-column gap-2">
                  <div class="card-header text-nowrap px-0">
                      {{ 
                        getTeetimeSetup.isCancellable 
                          ? "Scheduled Pause Time" 
                          : "Active Pause"
                      }}
                  </div>

                  <div class="justify-content-between d-flex card-subhead">

                    <span style="display: flex; flex-direction: row; align-items: center; gap: 5px;">
                      <div  style="background: #6D6D6D; border-radius: 8px;">
                        <img :src="clockIcon" style="padding: 3px;"/>
                        <span style="color: #fff; padding-right: 4px;" >{{ getTeetimeSetup.midRoundDelayTime}}</span>
                      </div>
                      <span v-if="getTeetimeSetup.isCancellable" class="tagmarshal-green" @click="cancelSchedule()">
                        Cancel
                      </span>
                    </span>

                    <b-button 
                      v-if="getTeetimeSetup.isCancellable"
                      variant="success" 
                      class="text-nowrap"
                      @click="openPauseDialog('edit')"
                      >
                        <img :src="gearIcon" />
                        Edit
                    </b-button>  

                  </div>

                </div>
              </div>
            </b-col>

          </template>
        </b-row>
        <template v-if="getSelectedHole.hole.name == 'Shotgun'">
          <TabBar shotgun="isShotgun" :isCustomVisible="isCustomVisible" :isCaddieVisible="isCaddieVisible"
            @updateShotgunTime="shotgunTime = $event" />
        </template>
        <template v-else>
          <TabBar :isCustomVisible="isCustomVisible" :isCaddieVisible="isCaddieVisible" />
        </template>
      </b-container>

      <!--  Cards TreeTimes   End -->

      <div class="widget-overlay" v-if="getIsLoading">
        <div class="center-overlay">
          <WhiteLoaderIcon />
        </div>
      </div>
    </div>
    <!-- Display Modal -->
     <template v-if="openDisplayDialogue">
      <DisplayModal :teetimesDisplay="getTeetimeSetup.teetimesDisplay" :dialogVisible="openDisplayDialogue" @closeDialog="openDisplayDialogue = false"></DisplayModal>
    </template>
    <!-- Data Directory Modal -->
    <DataDirectoryModal :dialogVisible="openDataDirectoryDialogue" @closeDialog="openDataDirectoryDialogue = false">
    </DataDirectoryModal>
    <SchedulePauseRound
      :dialogVisible="openPauseDialogue"
      :isPaused="getTeetimeSetup.midRoundDelayTime"
      @closeDialog="openPauseDialogue = false"
      @confirm="handlePauseConfirm"
    />
  </div>
</template>

<script>
import HeaderTee from '../components/header/HeaderTee.vue'
import BreadCrumb from '../components/teetime/BreadCrumb.vue'
import CardTeeTimesProps from '../components/teetime/CardTeeTimesProps.vue'
import ShotGunFilters from '../components/teetime/shotgunFilters.vue'
import DisplayModal from '../components/teetime/DisplayModal.vue'
import DataDirectoryModal from '../components/teetime/DataDirectoryModal.vue'
const TabBar = () => import('@/components/teetime/TabBar.vue');
import SideBar from '../components/main-menu/SideBar.vue'
import CustomLoader from '../components/LoadingBar.vue'
import WhiteLoaderIcon from '../components/svgs/WhiteLoaderIcon.vue'
import { mapGetters, mapActions, mapState } from 'vuex'
import '../assests/css/teetime.css'
import '../assests/css/variablegoaltimes.css'
import SchedulePauseRound from '../components/teetime/SchedulePauseRound.vue'

export default {
  head: {
    title: 'Tagmarshal Teetimes',
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.checkScreenWidth)
  },
  async mounted() {
    await this.$store.dispatch('teetimes/getTeetimeSetup')
    const displayCaddies = this.$store.getters['teetimes/getTeetimeSetup'].displayCaddies
    this.isCaddieVisible = displayCaddies
    const displayCustomFields = this.$store.getters['teetimes/getTeetimeSetup'].displayCustomFields
    this.isCustomVisible = displayCustomFields
    await this.$store.dispatch('teetimes/checkIfCourseUsingProvider')
    this.checkScreenWidth()
    window.addEventListener('resize', this.checkScreenWidth)
    const sidebar = this.$refs.sidebar
    const shotgunFilters = this.$refs.shotgunFilters
    sidebar.$el.addEventListener('mouseenter', () => {
      shotgunFilters.toggleMenu(false)
    })

    sidebar.$el.addEventListener('mouseleave', () => { })
    const vm = this;
    window.onload = function () {
      if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
      }
    }
    if (this.LocalData == false) {
      this.$store.commit('mapDashboard/commitAllowLocalSidebarData', false);
    }
  },
  computed: {
    ...mapState('shotgun', ['lastNine', 'shotgunType', 'goalTime', 'startSection', 'displayedData']),
    ...mapGetters('teetimes', ['getSelectedDate', 'getSelectedHole', 'getIfCourseUsingProvider', 'getIsLoading', 'getTeetimeSetup']),
    isMainMenuHidde() {
      return this.isSidebarOpen && this.isSmallScreen && this.isShow ? true : false
    },
    isShotgunAndValidTime() {
      const isShotgun = this.getSelectedHole.hole.name === 'Shotgun'
      const isValidTimeFormat = this.isValidTimeFormat(this.getSelectedHole.hole.name)
      return isShotgun || isValidTimeFormat
    },
  },
  data: () => ({
    LocalData: true,
    shotgunTime: null,
    isSmallScreen: false,
    textcard1: 'Start Settings',
    isShow: true,
    isCustomVisible: false,
    isCaddieVisible: true,
    isSmallScreen: false,
    isSidebarOpen: false,
    textcard2: 'Integration',
    textcard3: 'Manual',
    subhead1: 'Auto Assign',
    subheadPinning: 'Teetime Pinning',
    subhead2: 'Sync Teetimes',
    subhead3: 'Clear Teesheet',
    cardoption1: 'On/Off',
    cardoptionPinning: 'On/Off',
    cardoption2: 'with Jones',
    cardoption3: '',
    buttontext: 'Sync Teetimes',
    buttonTextCSV: 'Upload CSV',
    imgIcon: '~/assests/icons/add.png',
    notepadIcon: require('../assests/icons/notepad.svg'),
    pauseIcon: require('../assests/icons/pause.svg'),
    gearIcon: require('../assests/icons/gear.svg'),
    clockIcon: require('../assests/icons/clock.svg'),
    openDisplayDialogue: false,
    openDataDirectoryDialogue: false,
    openPauseDialogue: false,
    dialogueSource: '',
    bcrumbs: [
      {
        text: 'Administrator',
        href: '#',
      },
      {
        text: 'Starter',
        href: '#',
      },
      {
        text: 'Tee Times',
        href: '#',
      },
    ],
  }),
  methods: {

    openPauseDialog(type) {
      this.dialogueSource = type
      this.openPauseDialogue = true
    },
    async PauseRounds() {
      try {
        const res =  await this.$store.dispatch('teetimes/pauseRoundApi')
        console.log(res)
        this.$store.dispatch('teetimes/getTeetimeSetup')
        this.$vToastify.success(res.message ? res.message : 'Rounds paused successfully')
      } catch(err) {
        this.$vToastify.error( err.response.message || 'Failed to pause rounds')
      }

    },
    async RestartPlay() {
      try {
        const res = await this.$store.dispatch('teetimes/resumeRoundApi')
        console.log(res)
        this.$store.dispatch('teetimes/getTeetimeSetup')
        this.$vToastify.success(res.message ? res.message : 'Rounds resumed successfully')
      } catch(err) {
        this.$vToastify.error( err.response.message || 'Failed to resume rounds')
      }
    },
    async handlePauseConfirm(payload) {
      try {

        let res

        if (this.dialogueSource === 'scheduleRestart') {
          res = await this.$store.dispatch('teetimes/resumeRoundApi', payload.time)

        } else if (this.dialogueSource === 'edit') {
          res  = await this.$store.dispatch('teetimes/editPauseRoundApi', payload.time)
        } else {
          res =  await this.$store.dispatch('teetimes/pauseRoundApi', payload.time)
        }

        this.$store.dispatch('teetimes/getTeetimeSetup')
        this.$vToastify.success(res.message ? res.message : 'Rounds paused successfully')
        
      } catch(err) {
        this.$vToastify.error( err.response.message || 'Failed to pause rounds')
      }

    },

    async cancelSchedule() {
      try {
        const res =  await this.$store.dispatch('teetimes/deleteRoundPauseApi')
        console.log(res)
        this.$store.dispatch('teetimes/getTeetimeSetup')
        this.$vToastify.success(res.message ? res.message : 'Scheduled pause cancelled successfully')
      } catch(err) {
        this.$vToastify.error( err.response.message || 'Failed to cancel scheduled pause')
      }
    },
  
    ResumePlay() {
      console.log('Rounds resumed')
    },
    isValidTimeFormat(timeString) {
      const timePattern = /^[0-2][0-9]:[0-5][0-9]$/
      return timePattern.test(timeString)
    },
    handleShotgunTypeSelection(selectedShotgunType) {
      console.log('Selected Shotgun Type:', selectedShotgunType)
    },
    checkScreenWidth() {
      this.isSmallScreen = window.innerWidth <= 841
    },
    sidebarCollapsedHandler(toggle) {
      this.isSidebarOpen = !toggle
    },

    sidebarNotCollapsedHandler(toggle) {
      this.isSidebarOpen = !toggle
    },
    async handleCaddieSwitchChange() {
      await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/settings`, {
        displayCaddies: this.isCaddieVisible,
      })
    },
    async handleCustomFieldSwitchChange() {
      await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/settings`, {
        displayCustomFields: this.isCustomVisible,
      })
    },
  },
  components: {
    HeaderTee,
    BreadCrumb,
    CardTeeTimesProps,
    TabBar,
    CustomLoader,
    SideBar,
    WhiteLoaderIcon,
    ShotGunFilters,
    DisplayModal,
    DataDirectoryModal,
    SchedulePauseRound
  },
}
</script>
<style scoped>

.items-right-directory {
  margin-right: 40px !important;

}

.save-undo-shotgun {
  display: flex;
  justify-content: flex-end;
  margin-right: 50px;
}

@media screen and (max-width: 991px) and (min-width: 350px) {
  .switch-caddie-end {
    text-align: right !important;
  }

  ::v-deep .switch-caddie-end .switch {
    margin-right: 15px !important;
  }

  .caddie-switch-width {
    justify-content: space-between !important;
  }
}

.hidden-on-small-screen {
  display: none !important;
}

::v-deep .switch-caddie-end .switch {
  right: 4px !important;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  right: 0px;
  height: 32px;
  color: #ffff;
  margin-left: 0px !important;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on,
.switch-button-tee-off {
  position: relative !important;
  font-size: 12px !important;
  font-style: normal !important;
  font-weight: 400 !important;
  padding: 3px !important;
}

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(23px) !important;
  -ms-transform: translateX(23px) !important;
  transform: translateX(23px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 29px;
  width: 29px;
  left: 2px;
  bottom: 3.5px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 59px !important;
  height: 36px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.card-header {
  color: #fff;
  font-family: Roboto;
  font-size: 15px !important;
  font-style: normal;
  font-weight: 600;
  line-height: 100%;
  /* 16px */
  text-transform: capitalize;
}

.switch-button-tee-on {
  top: 3px !important;
  left: -2px !important;
}

.switch-button-tee-off {
  top: 3px !important;
  left: 1px !important;
}

.teetime-main,
.vertical-navbar {
  height: 100% !important;
}

.tagmarshal-green{
  color: #89BF40;
  cursor: pointer;
}
</style>
