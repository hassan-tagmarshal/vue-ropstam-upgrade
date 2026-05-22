<template>
  <div class="round-report">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <!-- Sub-Head Round Report -->
        <el-row :gutter="10" class="interaction-row mt-4">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p>Round Report</p>
                </div>
                <!-- {{ searchOption }} -->
              </el-col>
              <el-col :xs="24" :sm="24" :md="10" :lg="5" :xl="4" class="no_padding">
                <div class="grid-content bg-purple-light interact-breadcrumbs-main">
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Management </el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner"> Round Report</el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input @keyup.native="searchHistory" placeholder="Search History" class="interaction-search" v-model="searchOption">
                  <i slot="prefix" class="el-input__icon el-icon-search search-icon"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>
        <!-- End Sub-Head Round Report -->
        <!--  Round Report Content -->
        <el-row :gutter="10" class="interaction-row">
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5" class="p-0">
            <div class="grid-content bg-purple-light csv-interaction-main">
              <!-- {{ csvData }} -->
            <el-button @click="exportCSV()" :disabled="loading" class="interaction-csv" type="file">
              <img src="~@/assests/icons/upload-csv.svg" alt="" />
              {{ loading ? 'Loading CSV...' : 'Export CSV' }}
            </el-button>
             
               
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <Calender @report-data="handleReportData" />
            </div>
          </el-col>
        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent">
            <ReportTable @round-report-data="handleRoundReportData" :report-data="reportData" :searchOption="searchData" />
          </div>
        </el-col>
      </el-main>
    </el-container>
    <!-- Page Header Start -->
    <!-- Page Header End -->
  </div>
</template>
<script>
import VueJsonToCsv from 'vue-json-to-csv'
import ReportTable from '../components/RoundReport/ReportTable.vue'
import '../assests/css/interactions.css'
import '../assests/css/roundreport.css'
import HeaderTee from '../components/header/HeaderTee.vue'
import SideBar from '../components/main-menu/SideBar.vue'
import Calender from '../components/RoundReport/Calender.vue'
import { todaysDate } from '@/utils/helpers'
import { reactive } from 'vue'

export default {
  head: {
    title: 'Round Report',
  },
  components: {
    HeaderTee,
    Calender,
    ReportTable,
    VueJsonToCsv,
    SideBar,
  },
  created() {},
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
  },
  computed: {},
  data() {
    return {
      LocalData : true,
      csvData: [],
      loading: false,
      reportData: {
        startDate: '',
        endDate: '',
      },
      roundsData: null,
      dataForCsv: [],
      searchOption: '',
      showCreditCard: true,
      isShow: false,
      exportString: '',
      searchData : ''
    }
  },
  methods: {
    handleRoundReportData(roundReportData) {
      this.dataForCsv = roundReportData;
      this.loading = false;
    },
    // ------------------------STORE REPORT DATA-----------------------------
    handleReportData(data) {
      this.reportData = data
    },
    // ------------------------EXPORT CSV-----------------------------
    convertToCsv(data) {
      if (!data.length) return '';

      // Extract CSV headers
      const headers = Object.keys(data[0]);
      const csvRows = [];

      // Add header row
      csvRows.push(headers.join(','));

      // Add data rows
      for (const row of data) {
        const values = headers.map((header) => {
          // Handle commas and quotes safely
          const escaped =
            row[header] !== null && row[header] !== undefined
              ? String(row[header]).replace(/"/g, '""')
              : '';
          return `"${escaped}"`;
        });
        csvRows.push(values.join(','));
      }

      return csvRows.join('\n');
    },
    async exportCSV() {
      this.loading = true;
      let payload = {
        startDate: '',
        endDate: '',
      };

      // Handle default date range
      if (!this.reportData?.startDate || !this.reportData?.endDate) {
        const today = new Date();
        const formattedToday = today.toISOString().split('T')[0];
        payload.startDate = formattedToday;
        payload.endDate = formattedToday;
      } else {
        payload = this.reportData;
      }

      let apiUrl = `${this.$auth.$storage.getLocalStorage('baseUrl')}/roundreport/getRoundReportByDate`;
      let queryParams = `?startDate=${payload.startDate}&endDate=${payload.endDate}&export_data=true&sort=date+asc`;
      apiUrl += queryParams;
      if (this.searchOption.trim()) {
        apiUrl += `&searchString=${encodeURIComponent(this.searchOption.trim())}`;
      }

      try {
        const response = await this.$axios.$get(apiUrl, {
          headers: { Accept: 'application/json' },
        });

        const data = response || [];

        if (!data.length) {
          this.$message.warning('No data available to export.');
          return;
        }

        const csv = this.convertToCsv(data);

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const today = new Date().toISOString().split('T')[0];
        link.setAttribute('href', url);
        link.setAttribute('download', `round_report_${today}.csv`);
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        this.$message.success('CSV exported successfully.');
      } catch (err) {
        console.error('CSV Export Error:', err);
        this.$vToastify.error('Error exporting CSV.');
      } finally {
        this.loading = false;
      }
    },

    // ------------------------Search History-----------------------------
    searchHistory() {
       clearInterval(this.timeOut);
      this.timeOut = setTimeout(()=>{
        this.callRoundData();
      },2000)

    },
    callRoundData(){
      this.searchData = this.searchOption;

    },
    toggle() {
      this.showCreditCard = !this.showCreditCard
    },

    handleSuccess(val) {
      console.log('successData', val)
    },
    handleError(val) {},
  },
}
</script>
<style scoped>
.interaction-csv:disabled{
  background: #6d6d6d !important;
    border-radius: 4px !important;
    width: 144px !important;
    border: none !important;
    color: #fff !important;
  
}
.round-report .interaction-row {
  align-items: center;
  display: flex;
  padding: 0px 0px 18px 0px;
  justify-content: flex-end;
}
/* .no_padding {
  padding-right: 0px !important;
  padding-left: 15px !important;
} */
::v-deep .demo-input-suffix .el-input__inner::-webkit-input-placeholder {
  color: #919191;
}
</style>
