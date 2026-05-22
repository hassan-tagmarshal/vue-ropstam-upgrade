<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <!-- <MobileMenu /> -->

      <el-main class="main-menu-head">
        <div class="flexbox">
          <div class="main-menu-content">
            <div class="pin-holder">
              <h3 class="title">PIN LOCATIONS</h3>

              <div class="custom-tabs">
                <button
                  v-for="tab in tabs" :key="tab.name"
                  :class="['custom-tab', { active: activeTab === tab.name }]"
                  @click="activeTab = tab.name"
                >
                  {{ tab.label }}
                </button>
              </div>

              <!-- Use v-show to conditionally render components without unmounting them -->
              <Map v-if="activeTab === 'map'" />
              <Schedule v-if="activeTab === 'schedule'" />
              <Template v-if="activeTab === 'template'" @navigateToMap="setActiveTabToMap" />

              <!-- <Map /> -->
            </div>

          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

  <script>
  import "../assests/css/interactions.css";
  import HeaderTee from '../components/header/HeaderTee.vue'
  import SideBar from '../components/main-menu/SideBar.vue'
  import '../assests/css/main-menu.css'
  import Map from '../components/pin-location/pin-ol-map.vue'
  import Schedule from '../components/pin-location/schedule.vue'
  import Template from '../components/pin-location/template.vue'

  export default {
    components: {
      HeaderTee,
      SideBar,
      Map,
      Schedule,
      Template
    },
    data() {
      return {
         isShow: false,
         LocalData : true,
         activeTab: 'map',
         tabs: [
        { label: 'Current Pins', name: 'map' },
        { label: 'Schedule', name: 'schedule' },
        { label: 'Template', name: 'template' }
      ]
      };
    },
    mounted() {
      const vm = this;
      window.onload = function() {
      if (performance.navigation.type === 1) {
          vm.LocalData = false;
          vm.isShow = true;
          }
      }
      if(this.LocalData == false){
        this.$store.commit('mapDashboard/commitAllowLocalSidebarData',false);
      }
    },
    computed: {
    },
    methods: {
        handleTabClick(tab, event) {
        },
        setActiveTabToMap(template) {
          this.activeTab = 'map';
        }
    },
  };
  </script>

  <style scoped>
  /* Override Map.vue */
  .leaflet-marker-icon.leaflet-interactive {
    margin-top: -4px !important;
    height: 2px !important;
    z-index: 2;
  }
  ::v-deep .pin-holder .el-tabs__active-bar{
    display: none !important;
  }
  .custom-tabs {
  display: flex;
  margin-left: 42px;
  background: #212121;
  border-radius: 4px;
  margin-bottom: 20px;
  width: 400px;
  height: 32px;
}

.custom-tab {
  flex: 1;
  padding: 5px 16px;
  text-align: center;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  background: #222222;
  border: none;
  border-radius: 8px;
  margin-right: 2px;
}

.custom-tab.active {
  background: grey;
}

  .pin-holder {
    padding: 95px 20px;
  }
  .title {
    padding-left: 42px;
    color: white;
  }
  ::v-deep .el-tabs__nav {
      /* width: 20% !important; */
      margin-left: 42px !important;
      background: #212121;
      border-radius: 4px;
      display: flex;
  }
  ::v-deep .el-tabs__nav .el-tabs__item{
    width: -webkit-fill-available;
    color: #fff;
    /* background: grey; */
    margin: 2px;
    border-radius: 5px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: unset !important;
    width: 100px !important;
  }

  ::v-deep .el-tabs__nav .is-active{
    background: grey;
    display: flex;
    justify-content: center;
  }


  @media (max-width: 768px) {
    ::v-deep .el-tabs__nav {
      margin-left: 1px !important;
      background: #212121;
      border-radius: 4px;
      display: flex;
  }
  .custom-tabs {
  display: flex;
  margin-left: 5px;
  background: #212121;
  border-radius: 4px;
  margin-bottom: 20px;
  width: 100%;
  height: 32px;
}
.custom-tab {
  flex: 1;
  /* padding: 5px 16px; */
  text-align: center;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  background: #222222;
  border: none;
  border-radius: 8px;
  margin-right: 2px;
}
.pin-holder {
    width: fit-content;
  }
.custom-tab.active {
  background: grey;
  padding: 0px 0px;
}
.title {
    padding-left: 5px;
    color: white;
  }
}
  </style>
