<template>
  <div class="geofences-main">
    <el-container class="container-main-geofence">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="geofences-main-head mt-4">
        <!-- Sub-Head GeofencesBearches -->
        <el-row :gutter="10" class="geofence-row mt-3">
          <el-col :xs="24" :sm="24" :md="24" :lg="16" :xl="14">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple geofence-heading">
                  <p>GEOFENCE BREACHES</p>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col
            :xs="24"
            :sm="24"
            :md="10"
            :lg="5"
            :xl="5"
            class="no_padding adjust-geobreadcrums-size"
            style="margin-right: 20px"
          >
            <div
              class="grid-content bg-purple-light d-flex justify-content-end"
            >
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item
                  :to="{ path: '/' }"
                  class="geofence-breadcrumbs"
                  >Superintendent
                </el-breadcrumb-item>
                <el-breadcrumb-item class="interaction-inner">
                  Geofence Breaches</el-breadcrumb-item
                >
              </el-breadcrumb>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light mt-4">
              <div class="demo-input-suffix">
                <el-input
                  @input="searchHistory()"
                  placeholder="Search Breaches"
                  class="geofence-search"
                  v-model="searchOption"
                >
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="10" class="geofence-row">
          <el-col :xs="24" :sm="24" :md="19" :lg="19" :xl="19">
            <div class="grid-content bg-purple interaction-heading"></div>
          </el-col>
          <!-- <el-col :xs="24" :sm="24" :md="5" :lg="3" :xl="5" class="p-0" style="margin-right: 40px">
            <div class="grid-content bg-purple-light d-flex justify-content-end">              
              <el-button @click="exportCSV()" class="interaction-csv m-0" type="file">
                  <img src="~@/assests/icons/upload-csv.svg" alt="" />
                  Sync Events
                </el-button>
            </div>
          </el-col> -->
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="7">
            <div class="grid-content bg-purple-light">
              <calenderGeofenceBearches
                @updateLoader="loader = $event"
                @calenderSelectedDates="setCalenderDate"
              />
            </div>
          </el-col>
        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent">
            <geofenceTable
              :tableDataProp="tableListingData"
              :Loading="tableLoading"
              :currentSortString="sortDefault"
              @paginationData="setPaginationData"
              @sortingData="setSortData"
            />
          </div>
        </el-col>
      </el-main>
    </el-container>
  </div>
</template>
<script>
import HeaderGeo from "../components/header/HeaderTee.vue";
import SideBar from "../components/main-menu/SideBar.vue";
import calenderGeofenceBearches from "../components/geofenceBearches/CalenderGeofence.vue";
import geofenceTable from "../components/geofenceBearches/geofencebearchesTable.vue";
import "../assests/css/geofencebearches.css";
import { co } from '@fullcalendar/core/internal-common';
export default {
  data() {
    return {
      isShow: false,
      searchOption: "",
      LocalData: true,
      startDate: "",
      endDate: "",
      page: 1,
      pageSize: 10,
      sortDefault: "",
      debounceTimeout: null,
      tableListingData: "",
      tableLoading: false,
    };
  },
  components: {
    HeaderGeo,
    SideBar,
    calenderGeofenceBearches,
    geofenceTable,
  },
  mounted() {
    const vm = this;
    window.onload = function () {
      if (performance.navigation.type === 1) {
        vm.LocalData = false;
        vm.isShow = true;
      }
    };
    if (this.LocalData == false) {
      this.$store.commit("mapDashboard/commitAllowLocalSidebarData", false);
    }
    const moment = require("moment");
    const formattedDate = moment().format("YYYY-MM-DD");
    this.startDate = formattedDate;
    this.endDate = formattedDate;
    this.fetchDataBearches();
  },
  methods: {
    searchHistory() {
      this.tableLoading = true;
      this.debouncedSearch();
    },
    debouncedSearch() {
      if (this.debounceTimeout) {
        clearTimeout(this.debounceTimeout);
      }
      this.debounceTimeout = setTimeout(() => {
        this.page = 1;
        this.fetchDataBearches();
      }, 3000);
    },

    setSortData(obj) {
      let order = "";
      if (obj.order === "ascending" || obj.order === "asc") {
        order = "asc";
      } else if (obj.order === "descending" || obj.order === "desc") {
        order = "desc";
      } else if (obj.order === "") {
        const propToRemove = encodeURIComponent(obj.prop);
        this.sortDefault = this.sortDefault.split(',')
          .filter(item => {
            const parts = item.trim().split(' ');
            return parts[0] !== propToRemove;
          })
          .join(',');
        this.fetchDataBearches();
        return; 
      }

      let prop = obj.prop;
      let sorted = encodeURIComponent(prop) + " " + encodeURIComponent(order);

      const existingSorts = this.sortDefault.split(',');
      const updatedSorts = existingSorts.map(item => {
        const parts = item.trim().split(' ');
        if (parts[0] === encodeURIComponent(prop)) {
          return sorted;
        }
        return item;
      });

      if (!updatedSorts.some(item => item.startsWith(encodeURIComponent(prop)))) {
        this.sortDefault = existingSorts.concat(sorted).filter(Boolean).join(',');
      } else {
        this.sortDefault = updatedSorts.filter(Boolean).join(',');
      }

      this.fetchDataBearches();
    },
    setPaginationData(value) {
      this.page = value.page;
      this.pageSize = value.pageSize;
      this.fetchDataBearches();
    },
    setCalenderDate(data) {
      this.startDate = data.startDate;
      this.endDate = data.endDate;
      this.fetchDataBearches();
    },
    async fetchDataBearches() {
      this.tableLoading = true;
      const params = {
        startDate: this.startDate,
        endDate: this.endDate,
        sort: this.sortDefault,
        page: this.page,
        records: this.pageSize,
        search: this.searchOption,
      };
      console.log("params", params);
      try {
        const response = await this.$axios.get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/geofence/breaches`,
          { params }
        );
        if (response) {
          this.tableLoading = false;
          this.tableListingData = response.data;
        }
      } catch (err) {}
    },
  },
};
</script>
<style></style>
