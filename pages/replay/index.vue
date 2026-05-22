<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <el-row :gutter="10" class="interaction-row mt-4">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p>Replay</p>
                </div>
              </el-col>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="10" class="interaction-row">
          <el-col
            :xs="24"
            :sm="24"
            :md="10"
            :lg="5"
            :xl="4"
            class="no_padding"
            :offset="14"
          >
            <div class="grid-content bg-purple-light interact-breadcrumbs-main">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item
                  :to="{ path: '/' }"
                  class="interaction-breadcrumbs"
                  >Marshal
                </el-breadcrumb-item>
                <el-breadcrumb-item class="interaction-inner"
                  >Replay</el-breadcrumb-item
                >
              </el-breadcrumb>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="4">
            <div class="grid-content bg-purple-light">
              <CalendarReplay @date-changed="handleDateChange" />
            </div>
          </el-col>
        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent">
            <ReplayTable
              :start-date="startDate"
              :end-date="endDate"
            />
          </div>
        </el-col>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import moment from "moment";

import ReplayTable from "../../components/replay/ReplayTable.vue";
import HeaderTee from "../../components/header/HeaderTee.vue";
import SideBar from "../../components/main-menu/SideBar.vue";
import CalendarReplay from "../../components/replay/CalendarReplay.vue";
import "../../assests/css/interactions.css";

export default {
  head: {
    title: "Tagmarshal Replay",
  },
  async mounted() {
    const vm = this;
    window.onload = function () {
      if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
      }
    };
    if (this.LocalData == false) {
      this.$store.commit("mapDashboard/commitAllowLocalSidebarData", false);
    }
  },
  computed: {},
  data() {
    const today = moment().format("YYYY-MM-DD");
    return {
      searchOption: "",
      showCreditCard: true,
      isShow: false,
      LocalData: true,
      startDate: today,
      endDate: today,
    };
  },
  methods: {
    handleDateChange({ startDate, endDate }) {
      this.startDate = startDate;
      this.endDate = endDate;
    },
  },
  components: {
    HeaderTee,
    CalendarReplay,
    ReplayTable,
    VueJsonToCsv,
    SideBar,
  },
};
</script>
<style scoped>
.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}
</style>
