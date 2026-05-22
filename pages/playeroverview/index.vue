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
        <!-- Sub-Head Player Report  -->
        <el-row :gutter="10" class="players-report-row mt-4">
          <el-col :xs="24" :sm="24" :md="12" :lg="15" :xl="17">
            <el-row class="d-flex justify-content-between align-items-center">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple player-report-heading">
                  <p>Player Report</p>
                </div>
              </el-col>

              <el-col :xs="24" :sm="24" :md="10" :lg="8" :xl="8">
                <div class="grid-content bg-purple " style="display:flex; justify-content:end;">
                  <div class="card card-bg player-report" style="height: 77px !important; width: 165px">
                    <div class="card-header text-white">Upload Players</div>
                    <div class="card-player px-3">
                      <el-button type="success" @click="openCsvDialog">
                        <span class="btn-upload">
                          <img src="../../assests/icons/player-upload-csv.svg" alt=""> Upload CSV
                        </span>
                      </el-button>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </el-col>

          <el-col :xs="24" :sm="24" :md="12" :lg="9" :xl="7">
            <el-row class="d-flex align-items-center mb-2">
              <el-col :xs="24" :sm="24" :md="10" :lg="10" :xl="10" class="d-flex justify-content-end" style="margin-right: 40px;">
                <div class="grid-content bg-purple interaction-heading">
                  <el-breadcrumb separator-class="el-icon-arrow-right">
                    <el-breadcrumb-item :to="{ path: '/' }"
                      class="interaction-breadcrumbs">Management</el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner">
                      Player Report
                    </el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="14" :lg="14" :xl="14">
                <div class="grid-content bg-purple interaction-heading">
                  <div class="demo-input-suffix">
                    <el-input @keyup.native.enter="searchHistory" placeholder="Search Player"
                      class="interaction-search" v-model="searchOption">
                      <i slot="prefix" class="el-input__icon el-icon-search"></i>
                    </el-input>
                  </div>
                </div>
              </el-col>
            </el-row>
            <el-row class="d-flex" >
              <el-col :xs="24" :sm="24" :md="10" :lg="10" :xl="10" class="d-flex justify-content-end" style="margin-right: 40px;">
                <div class="grid-content bg-purple">
                  
                  <VueJsonToCsv 
                    :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]"
                    csv-title="player_report"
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
              <el-col :xs="24" :sm="24" :md="14" :lg="14" :xl="14">
                <div class="grid-content bg-purple interaction-heading">
                  <Calendar @report-data="handleReportData"/>
                </div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
        <!-- End Sub-Head Player Report  -->

        <!--  Player Report  Content -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent">
            <playerTable :report-data="reportData" v-on:setCsvData="csvData = $event" :searchOption="searchOption"/>
          </div>
        </el-col>
        <!-- End Player Report  Content -->
      </el-main>
    </el-container>
    <!-- Page Header Start -->
    <!-- Page Header End -->

    <el-dialog
    title="CSV Upload"
    :visible.sync="csvDialogVisible"
    width="30%"
    @close="resetCsvDialog"
    class="csv-upload-dialog"
  >
    <span class="csv-dialog-text">Download and use the CSV template and populate it with your player names.</span>
    <span slot="footer" class="dialog-footer">
      
      <span class="cancel-btn-wrap" @click="downloadTemplate">Download Template</span>
      <el-button type="success" @click="confirmCsvUpload" class="csv-upload-btn">
        <label for="file-upload" v-b-modal.modal-close_visit class="btn btn-success btn-sm m-1" style="background: #89bf40; padding: 10px 25px 10px 25px; display: flex; align-items: center">
            <input v-on:change="uploadFile($event)" ref="file" id="file-upload" type="file" name="file" />
            <img src="../../assests/icons/upload.svg" style="width: 18px; height: 18px" /> &nbsp; Upload CSV
          </label>
      </el-button>
    </span>
  </el-dialog>
  </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import playerTable from "../../components/player-report/playerTable.vue";
import "../../assests/css/interactions.css";
import HeaderTee from "../../components/header/HeaderTee.vue";

import SideBar from "../../components/main-menu/SideBar.vue";
import Calendar from "../../components/player-report/calendar.vue";
import { todaysDate } from "@/utils/helpers";
import { reactive } from "vue";

export default {
  head: {
    title: "Tagmarshal Player Report",
  },

  computed: {},
  data() {
    return {
      csvData: [],
      csvDialogVisible: false,
      reportData: {
        startDate: "",
        endDate: "",
      },
      searchTemplatesForm: reactive({
        searchString: "",
      }),
      searchOption: "",
      showCreditCard: true,
      isShow: false,
      isLoading: false,
      LocalData : true,
    };
  },
  watch: {
    // csvData: {
    //   deep: true,
    //   handler(newValue, oldValue) {
    //     this.csvData = newValue
    //   },
    // }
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
    openCsvDialog() {
      this.csvDialogVisible = true;
    },
    resetCsvDialog() {
      this.csvDialogVisible = false;
    },
    handleReportData(data) {
      console.log(data);
      this.reportData = data;
    },
    // ------------------------EXPORT CSV-----------------------------
    /**
     * Using 2 buttons for export csv. One is hidden and one is visible.
     * On clicking Export CSV, data will be fetched from API and then hidden export csv button will be clicked 
     * to download the csv file.
     */
    async exportCSV() {
      // alert('test')
      this.isLoading = true

      let apiUrl = `${this.$auth.$storage.getLocalStorage(
        "baseUrl"
      )}/playerreport/csv`;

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
        // apiUrl += `/2023-10-04/2024-01-31`;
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
    //---------------DOWNLOAD TEMPLATE--------------
    async downloadTemplate() {
      try {
        window.open("https://central.tagmarshal.golf/player.csv", "_blank");
      } catch (err) {}
    },
    //-----------------UPLOAD FILE-----------------
    async uploadFile(event) {
      const uploadCsvForm = new FormData();
      let file = this.$refs.file.files[0];
      if (file.type.split("/")[1] == "csv") {
        uploadCsvForm.append("file", file);
        try {
          const res = await this.$axios.$post(
            `${this.$auth.$storage.getLocalStorage("baseUrl")}/players/upload`,
            uploadCsvForm
          );

          this.resetCsvDialog();
          this.$vToastify.success("File Uploaded Successfully");
        } catch (err) {
          this.$vToastify.error("File Uploading Failed!!");
          console.log("Errors", err);
        }
      } else {
        this.$vToastify.info("File Should Be In CSV Format");
      }
    },
  },
  components: {
    HeaderTee,
    Calendar,
    VueJsonToCsv,
    playerTable,
    SideBar,
  },
};
</script>

<style scoped>
.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}

.players-report-row {
  align-items: center;
  display: flex;
  padding: 0px 0px 18px 0px;
  justify-content: flex-end;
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

::v-deep .csv-upload-dialog .el-dialog{
  margin-top: 21vh !important;  
    width: 30%;
    border-radius: 10px;
    background: #353535;
}
::v-deep .csv-upload-dialog .el-dialog__title{
  color: #FFF;
    font-family: Roboto;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
}

.csv-upload-dialog .csv-dialog-text{
  color: #FFF;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    word-break: auto-phrase;
}
.csv-upload-dialog .cancel-btn-wrap{
  color: var(--Tag-Green, #89BF40);
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    margin-right: 20px;
}
::v-deep .csv-upload-dialog .csv-upload-btn span{
  height: 30px;
  width: 115px;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    display: flex;
}
::v-deep .csv-upload-dialog .csv-upload-btn{
  height: 40px;
  width: 115px;
}
::v-deep .csv-upload-dialog .csv-upload-btn span label{
  
    padding: 0px !important;
}
::v-deep .csv-upload-dialog .csv-upload-btn span:focus-visible {
    outline: 0px !important;
}
::v-deep .csv-upload-dialog .csv-upload-btn:focus {
    border: none !important;
}
::v-deep .csv-upload-dialog .csv-upload-btn:hover {
    border: none !important;
}

::v-deep .el-icon-loading{
  order:2;
}

::v-deep .el-button.is-loading span{
  padding: 0.5rem;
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

.player-report-heading > p {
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
.player-heading {
  display: flex;
  justify-content: space-around;
}
.player-heading-csv {
  margin-left: 10px;
}
@media only screen and (min-width: 350px) and (max-width: 991px) {
  .players-report-row {
    align-items: center;
    display: flex;
    padding: 0px 0px 18px 0px;
    justify-content: flex-end;
    flex-direction: column;
  }
  .player-heading {
    display: flex;
    justify-content: flex-start;
  }

  .player-heading-csv {
    padding-bottom: 10px;
    margin-left: 0px;
  }

  .player-heading {
    padding-bottom: 10px;
  }
}
</style>