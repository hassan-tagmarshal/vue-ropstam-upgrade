<template>
  <div class="usermanagement-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar @sidebarCollapsed="sidebarCollapsedHandler" @notSidebarCollapsed="sidebarNotCollapsedHandler" v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head" :class="{ 'hidden-on-small-screen': isMainMenuHidde }">
    <el-row :gutter="10" class="usermanagement-row">
      <div class="w-100 alignment-subhead-active">
        <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15">
          <div class="grid-content bg-purple interaction-heading" style="padding-top: 5px;">
            <p> Windtag </p>
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5">
          <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main" style="padding-top: 20px;">
            <el-breadcrumb separator-class="el-icon-arrow-right">
              <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Superintendent </el-breadcrumb-item>
              <el-breadcrumb-item :to="{ path: '/windtag-live' }" class="interaction-inner">WindTag Live</el-breadcrumb-item>
            </el-breadcrumb>
          </div>
        </el-col>
      </div>
    </el-row>

    <div class="row mt-1">
      <div class="col-lg-12 col-md-12 mb-4">
        <!-- course conditions still need to be integrated -->
           <!-- <CourseConditionsWidget 
              :temp="currentWeather.temp"
              :tempUnit="config.tempUnit"
              :conditionText="currentWeather.condition"
              :windSpeed="averageWind.speed"
              :windUnit="config.windUnit"
              :windBearing="averageWind.bearing"
              :windBearingText="averageWind.bearingText"
            /> -->
          <WindTable :holes="holesData" />
      </div>
      <!-- <div class="col-lg-6 col-md-12 mb-4">
          <CourseMap />
      </div> -->
    </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
// import CourseConditionsWidget from './CourseConditionsWidget.vue';
import WindTable from './WindtagTable.vue';
// import CourseMap from './CourseMap.vue';

export default {
    name: 'WindTagDashboard',
    components: {
        // CourseConditionsWidget,
        WindTable,
        // CourseMap
    },
    data() {
        return {
            config: {
                tempUnit: 'F',
                windUnit: 'MPH'
            },
            currentWeather: {
                temp: 72,
                condition: 'Partly Cloudy'
            },
            averageWind: {
                speed: 5,
                bearing: 135,
                bearingText: 'South East'
            },
        }
    },
    // mounted() {
    //     this.fetchData();
    //     this.polling = setInterval(this.fetchData, 5000);
        
    // },
    // beforeDestroy() {
    //     clearInterval(this.polling);
    // },
    // methods: {
    //     fetchData() {
    //         // Mock data for now
    //         // In real implementation, this would call the API
    //         const now = new Date();
    //         this.holesData = Array.from({ length: 18 }, (_, i) => ({
    //             number: i + 1,
    //             lastReceived: new Date().toISOString(), // Mocking live status
    //             windSpeed: Math.floor(Math.random() * 12),
    //             windUnit: 'MPH',
    //             windBearing: Math.floor(Math.random() * 360),
    //             windBearingText: 'N',
    //             pinIn: i % 2 === 0,
    //             windCategory: 'Moderate',
    //             windEffect: 'Hurting from Left',
    //             // Generate 24h mock data points
    //             graphData: Array.from({ length: 24 }, (__, h) => {
    //                 const t = new Date(now);
    //                 t.setHours(h, 0, 0, 0); // 00:00 to 23:00 today (or past 24h logic)
    //                 return {
    //                     timestamp: t.toISOString(),
    //                     speed: Math.floor(Math.random() * 15)
    //                 };
    //             }).filter(p => new Date(p.timestamp) < now) // Only partial data for demo
    //         }));
            
    //         // Randomize weather slightly to visuals update (testing 5s poll)
    //          this.averageWind.speed = Math.floor(Math.random() * 10);
    //     }
    // }
}
</script>

<style scoped>
.windtag-dashboard {
    background-color: #1a1a1a;
    min-height: 100vh;
}
.page-title {
    font-weight: 300;
    margin-bottom: 5px;
    letter-spacing: 1px;
}
.breadcrumbs {
    font-size: 14px;
    color: #888;
}
.text-muted {
    color: #888 !important;
}
</style>
