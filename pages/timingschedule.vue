<template>
    <div class="usermanagement-main">
      <el-container class="container-main-interactions">
        <el-header>
          <HeaderTee @sideBarToggle="isShow = !isShow" />
        </el-header>
        <Transition duration="100" name="bounce">
          <SideBar @sidebarCollapsed="sidebarCollapsedHandler" @notSidebarCollapsed="sidebarNotCollapsedHandler" v-if="isShow" />
        </Transition>
        <el-main class="interaction-main-head mobile-main-schedule" :class="{ 'hidden-on-small-screen': isMainMenuHidde }">
            <div class="time-display">
              <span class="time-display-value">{{ currentTime }}</span>
            </div>
            <TimeScheduleTable class="h-100"/>
        </el-main>
      </el-container>

      <!-- Page Header End -->
    </div>
</template>

<script>
  import '../assests/css/timing-schedule.css'

  import HeaderTee from '../components/header/HeaderTee.vue'
  import TimeScheduleTable from '../components/TimingSchedule/TimeScheduleTable.vue'
  import SideBar from '../components/main-menu/SideBar.vue'

  import { reactive } from 'vue'
  export default {
    head: {
      title: 'Timing Schedule',
    },
    components: {
      HeaderTee,
      TimeScheduleTable,
      SideBar,
    },
    data: () => ({
      searchOption: '',
      isShow: false,
      dialogVisible: false,
      isSmallScreen: false,
      isSidebarOpen: false,
      LocalData : true,
      currentTime: '',
      timeInterval: null,
    }),
    created() {
    },
    mounted() {
      this.checkScreenWidth()
      window.addEventListener('resize', this.checkScreenWidth)
      this.updateTime()
      this.timeInterval = setInterval(this.updateTime, 1000)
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
    computed: {
      isMainMenuHidde() {
        return this.isSidebarOpen && this.isSmallScreen && this.isShow ? true : false
      },
    },
    beforeUnmount() {
      window.removeEventListener('resize', this.checkScreenWidth)
      if (this.timeInterval) {
        clearInterval(this.timeInterval)
      }
    },
    methods: {
      updateTime() {
        const now = new Date()
        const hours = String(now.getHours()).padStart(2, '0')
        const minutes = String(now.getMinutes()).padStart(2, '0')
        const seconds = String(now.getSeconds()).padStart(2, '0')
        this.currentTime = `${hours}:${minutes}:${seconds}`
      },

      checkScreenWidth() {
        this.isSmallScreen = window.innerWidth <= 767
      },
      sidebarCollapsedHandler(toggle) {
        this.isSidebarOpen = !toggle
      },

      sidebarNotCollapsedHandler(toggle) {
        this.isSidebarOpen = !toggle
      },
      openDialogue() {
        this.dialogVisible = true
      },
      closeDialogue() {
        this.dialogVisible = false
      },
    },
  }
</script>

<style scoped>
  .time-display {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    padding: 8px 12px;
    margin-bottom: 10px;
    font-family: 'Courier New', monospace;
  }

  .time-display-label {
    font-size: 14px;
    color: #888;
  }

  .time-display-value {
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    background: #222;
    padding: 4px 10px;
    border-radius: 4px;
    min-width: 90px;
    text-align: center;
  }

  /* .hidden-on-small-screen {
    display: none !important;
  }
 ::v-deep  .input-search-usermanagement input.el-input__inner{
    background: #222222 !important;
}
.input-search-usermanagement .el-input{
  top: -2px !important;
} */

.swith-dialog {
  padding-left: 9px !important;
  padding-right: 5px !important;
}
</style>
