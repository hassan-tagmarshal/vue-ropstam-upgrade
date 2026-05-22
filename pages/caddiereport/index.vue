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
        <!-- Sub-Head Caddie Report -->
        <el-row :gutter="10" class="caddie-player-row mt-4">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" style="margin-right: 30px;">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="17" :xl="17">
                <div class="grid-content bg-purple interaction-heading">
                  <p>Caddie Report</p>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="10" :lg="5" :xl="5" class="no_padding">
                <div class="grid-content bg-purple-light d-flex justify-content-end">
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Management
                    </el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner">
                      Caddie Report</el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input @keyup.native.enter="searchHistory" placeholder="Search Caddie" class="interaction-search"
                  v-model="searchOption">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>
        <!-- End Sub-Head Caddie Report -->
        <!--  Caddie Report Content -->
        <el-row :gutter="10" class="caddie-player-row">
          <el-col :xs="24" :sm="24" :md="5" :lg="3" :xl="4" style="margin-right: 20px;">
            <div class="grid-content bg-purple-light d-flex justify-content-end">
              <VueJsonToCsv
                    :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]"
                    csv-title="caddie_report"
                    :labels="{
                      name: { title: 'First Name' },
                      surname: { title: 'Last Name' },
                      roundsTracked: { title: 'Rounds Tracked' },
                      roundTimeAvg: { title: 'Avg. Round Time' },
                      problemGroups: { title: 'Problem Groups' },
                      problemGroupsPerc: { title: 'Problem Group %' },
                      delayedGroups: {title: 'Delayed Groups' },
                      delayedGroupsPerc: {title: 'Delayed Groups %' },
                      interventions: {title: 'Interventions' },
                      checkIns: {title: 'Check-Ins' },
                      onPaceGroups: {title: 'On Pace Groups' },
                      onPaceGroupsPerc: {title: 'On Pace Groups %' },
                      slowGroups: {title: 'Slow Groups' },
                      slowGroupsPerc: {title: 'Slow Groups' },
                      delayerGroups: {title: 'Delayer Groups' },
                      delayerGroupsPerc: {title: 'Delayer Groups %' },
                    }"
                    @success="(val) => handleSuccess(val)"
                    @error="(val) => handleError(val)">
                  <button ref="downloadCSV" class="interaction-csv d-none" type="file">
                    <img src="~@/assests/icons/upload-csv.svg" alt="" />
                    Hidden Export CSV
                  </button>
                  <el-button :loading="isLoading" @click.stop="exportCSV" class="interaction-csv m-0 d-flex align-items-center" type="file">
                    <img src="~@/assests/icons/upload-csv.svg" alt="" />
                    Export CSV
                  </el-button>
                  </VueJsonToCsv>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <Calendar  @report-data="handleReportData"/>
            </div>
          </el-col>
        </el-row>

        <!--  Caddie Report Content -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent">
            <caddieTable :report-data="reportData" v-on:setCsvData="csvData = $event" :searchOption="searchOption" />
          </div>
        </el-col>
        <!-- End Caddie Report Content -->
      </el-main>
    </el-container>
    <!-- Page Header Start -->
    <!-- Page Header End -->
  </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import caddieTable from "../../components/caddie-report/caddieTable.vue";
import "../../assests/css/interactions.css";
import HeaderTee from "../../components/header/HeaderTee.vue";

import SideBar from "../../components/main-menu/SideBar.vue";
import Calendar from "../../components/caddie-report/calendar.vue";
import { todaysDate } from "@/utils/helpers";
import { reactive } from "vue";

export default {
  // auth: false,
  head: {
    title: "Tagmarshal Caddie Report",
  },
  computed: {

  },
  data() {
    return{
      csvData: [],
      reportData: {
        startDate: '',
        endDate: '',
      },
    searchOption: "",
    showCreditCard: true,
    isShow: false,
    isLoading: false,
    LocalData : true,
    }
  },
   
  mounted() {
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
    // this.exportCSV();
  },

  methods: {
    handleReportData(data) {
     console.log(data)
      this.reportData = data
    },
    // ------------------------EXPORT CSV-----------------------------
    async exportCSV() {
      // alert('test')
      this.isLoading = true
      let apiUrl = `${this.$auth.$storage.getLocalStorage("baseUrl")}/caddie/csv`;

      if (
        !this.reportData ||
        !this.reportData.startDate ||
        !this.reportData.endDate
      ) {
        const today = new Date().toISOString().split("T")[0];
        // Get the date from one month ago
        const oneMonthAgoDate = new Date();
        oneMonthAgoDate.setMonth(oneMonthAgoDate.getMonth() - 1);

        const startDate = oneMonthAgoDate.toISOString().split('T')[0];
        const endDate = today;

        apiUrl += `/${startDate}/${endDate}`;
        // apiUrl += `/2024-01-04/2024-01-31`;
      } 
      else {
        apiUrl += `/${this.reportData.startDate}/${this.reportData.endDate}`;
      }

      if (this.searchOption.trim() !== "") {
        apiUrl += `?searchString=${encodeURIComponent(
          this.searchOption.trim()
        )}`;
      }

      try {
        const response = await this.$axios.$get(apiUrl);
        
        this.csvData = this.parseCSV(response);
        
        setTimeout(() => {
          this.$refs.downloadCSV.click()
        }, 1000)

      } catch (err) {
        console.log("CSV-Error>", err);
      }
      finally{
        this.isLoading = false
      }
    },
    parseCSV(csvString) {
      // Split the CSV string into rows
      const rows = csvString.trim().split("\n");
      // Extract headers from the first row and remove spaces
      const headers = rows
        .shift()
        .split(",")
        .map((header) => header.trim().replace(/\s+/g, ""));
      // Initialize an array to store the result objects
      const result = [];
      // Process each row
      rows.forEach((row) => {
        // Split each row into values
        const values = row.split(",");
        // Create an object with headers as keys and values as values
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = values[index] ? values[index].trim() : "";
        });
        // Push the object to the result array
        result.push(obj);
      });
      return result;
    },
    handleSuccess(val) {
      console.log("successData", val);
    },
    handleError(val) {},
  },
  components: {
    HeaderTee,
    Calendar,
    VueJsonToCsv,
    caddieTable,
    SideBar,
  },
};
</script>

<style scoped>
.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}

.card-player button {
  width: 100%;
  height: 30px;
  text-align: start;
  padding-left: 10px;
  display: flex;
  align-items: center;
  border: none !important;
}

.card-player button img {
  padding-right: 10px;
}

.btn-upload {
  display: flex !important;
  align-items: center !important;
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  width: 100%;
  font-style: normal;
  font-weight: 400;
}

.btn-upload:hover {
  display: flex !important;
  align-items: center !important;
  text-align: center;
  font-family: Roboto;
  width: 100%;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.caddie-player-row {
  align-items: center;
  display: flex;
  padding: 0px 0px 15px 0px;
  justify-content: flex-end;
}

.player-report-heading>p {
  color: #fff;

  font-family: "Barlow Condensed";
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  /* 24px */
  text-transform: uppercase;
}

.card-header {
  color: #fff;

  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
}

::v-deep .el-icon-loading{
  order:2;
}

::v-deep .el-button.is-loading span{
  padding: 0.5rem;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
  .player-heading-csv {
    padding-bottom: 10px;
  }

  .player-heading {
    padding-bottom: 10px;
  }

  .caddie-player-row {
    align-items: center;
    display: flex;
    padding: 0px 0px 18px 0px;
    flex-direction: column;
  }
}
</style>
