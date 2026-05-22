<template>
  <div class="pace-disruptors">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <div class="content-container">
        <!-- Sub-Head Pace Disruptors -->
        <el-row :gutter="10" class="interaction-row mt-4">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p>Pace Disruptors</p>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="10" :lg="5" :xl="4" class="no_padding">
                <div class="grid-content bg-purple-light interact-breadcrumbs-main">
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Management </el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner"> Pace Disruptors</el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5" v-if="activeTab === 'history'">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input @keyup.native="searchHistory" placeholder="Search History" class="interaction-search" v-model="searchOption">
                  <i slot="prefix" class="el-input__icon el-icon-search search-icon"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>
        <!-- End Sub-Head Pace Disruptors -->
        <!-- Pace Disruptors Content -->
        <el-row :gutter="10" class="interaction-row mt-0">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0">
            <div class="grid-content bg-purple-light page-selector-container">
              <div class="page-selector-rocker">
                <span 
                  class="page-selector-btn" 
                  @click="activeTab = 'history'" 
                  :class="{ 'active-tab': activeTab === 'history' }"
                >History</span>
                <span 
                  class="page-selector-btn" 
                  @click="activeTab = 'settings'" 
                  :class="{ 'active-tab': activeTab === 'settings' }"
                >Settings</span>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5" class="p-0" v-if="activeTab === 'history'">
            <div class="grid-content bg-purple-light csv-interaction-main">
              <el-button 
                :disabled="loading || !paceDisruptorsData || paceDisruptorsData.length === 0" 
                @click="exportCSV"
                class="interaction-csv" 
                type="file">
                <img src="~@/assests/icons/upload-csv.svg" alt="" />
                Export CSV
              </el-button>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" v-show="activeTab === 'history'">
            <div class="grid-content calendar-pd bg-purple-light">
              <Calender @report-data="handleReportData" />
            </div>
          </el-col>
        </el-row>
        <el-row class="table-row">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="tabcontent">
              <div class="table-container">
                <div v-if="activeTab === 'history'">
                  <PaceDisruptorsTable 
                    @pace-disruptors-data="handlePaceDisruptorsData" 
                    @sort-change="handleSortChange"
                    @pagination-change="handlePaginationChange"
                    :report-data="reportData" 
                    :searchOption="searchOption" />
                </div>
                <div v-else>
                  <PaceDisruptorsSettings />
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import VueJsonToCsv from 'vue-json-to-csv'
import PaceDisruptorsTable from '@/components/PaceDisruptors/PaceDisruptorsTable.vue'
import PaceDisruptorsSettings from '@/components/PaceDisruptors/PaceDisruptorsSettings.vue'
import '@/assests/css/interactions.css'
import HeaderTee from '@/components/header/HeaderTee.vue'
import SideBar from '@/components/main-menu/SideBar.vue'
import Calender from '@/components/PaceDisruptors/Calender.vue'
import { todaysDate } from '@/utils/helpers'
import { reactive } from 'vue'
import { mapGetters, mapActions } from 'vuex'
import { format } from 'date-fns'
import { debounce } from 'lodash'

export default {
  head: {
    title: 'Pace Disruptors',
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
    
    // Set default date range to current day
    const today = new Date()
    const formattedDate = format(today, 'yyyy-MM-dd')
    this.reportData = {
      startDate: formattedDate,
      endDate: formattedDate
    }
    
    // Don't fetch here - let the table component handle initial fetch
  },
  computed: {
    ...mapGetters({
      isLoading: 'paceDisruptors/getIsLoading',
      error: 'paceDisruptors/getError',
      totalPages: 'paceDisruptors/getTotalPages',
      totalRecords: 'paceDisruptors/getTotalRecords'
    })
  },
  data() {
    return {
      LocalData: true,
      loading: false,
      reportData: {
        startDate: '',
        endDate: '',
      },
      paceDisruptorsData: [],
      searchOption: '',
      isShow: false,
      pageSize: 10,
      currentPage: 1,
      sortBy: '',
      activeTab: 'history'
    }
  },
  methods: {
    ...mapActions({
      fetchPaceDisruptors: 'paceDisruptors/fetchPaceDisruptors',
      exportPaceDisruptorsCsv: 'paceDisruptors/exportPaceDisruptorsCsv'
    }),
    
    handlePaceDisruptorsData(paceDisruptorsData) {
      console.log('handlePaceDisruptorsData', paceDisruptorsData)
      this.paceDisruptorsData = paceDisruptorsData;
    },
    
    // ------------------------STORE REPORT DATA-----------------------------
    handleReportData(data) {
      this.reportData = data
      // Table component will react to reportData change via watcher
    },
    
    // ------------------------EXPORT CSV-----------------------------
    async exportCSV() {
      this.loading = true
      
      try {
        // Match the exact query params from the current table view
        const payload = {
          startDate: this.reportData.startDate || format(new Date(), 'yyyy-MM-dd'),
          endDate: this.reportData.endDate || format(new Date(), 'yyyy-MM-dd'),
          sort: this.sortBy || 'date+asc',
          page: this.currentPage,
          records: this.pageSize,
          searchString: this.searchOption
        }
        
        console.log('Export CSV - Payload:', payload)
        
        const csvData = await this.exportPaceDisruptorsCsv(payload)
        
        console.log('Export CSV - Data received type:', typeof csvData)
        console.log('Export CSV - Data received:', csvData)
        
        if (csvData) {
          let csvContent = ''
          
          // Check if response is already a CSV string
          if (typeof csvData === 'string') {
            csvContent = csvData
          } else if (Array.isArray(csvData) && csvData.length > 0) {
            // Convert array to CSV string
            const headers = Object.keys(csvData[0]).join(',')
            const rows = csvData.map(row => 
              Object.values(row).map(val => {
                // Handle values with commas by wrapping in quotes
                if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
                  return `"${val.replace(/"/g, '""')}"`
                }
                return val
              }).join(',')
            )
            csvContent = [headers, ...rows].join('\n')
          } else {
            this.$message.warning('No data to export')
            return
          }
          
          // Create download link
          const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
          const link = document.createElement('a')
          link.href = window.URL.createObjectURL(blob)
          
          // Format filename as PaceDisruptors_DDMMYYYY.csv
          const date = new Date()
          const day = String(date.getDate()).padStart(2, '0')
          const month = String(date.getMonth() + 1).padStart(2, '0')
          const year = date.getFullYear()
          
          link.download = `PaceDisruptors_${day}${month}${year}.csv`
          link.click()
          
          this.$message.success('CSV exported successfully')
        } else {
          this.$message.warning('No data to export')
        }
      } catch (error) {
        console.error('Export CSV error:', error)
        this.$message.error('Failed to export CSV')
      } finally {
        this.loading = false
      }
    },

    // ------------------------Search History-----------------------------
    // Search is now handled by the table component
    searchHistory() {
      // No action needed - table component watches searchOption
    },

    handleSuccess(val) {
      console.log('successData', val)
    },
    handleError(val) {},
    
    // Format date for display
    formatDate(dateString) {
      if (!dateString) return '-'
      return format(new Date(dateString), 'MMM dd, yyyy')
    },
    
    // Handle sort change from table
    handleSortChange(sortData) {
      this.sortBy = sortData.sort
      this.currentPage = sortData.page
      this.pageSize = sortData.records
    },
    
    // Handle pagination changes from table
    handlePaginationChange(paginationData) {
      this.currentPage = paginationData.page
      this.pageSize = paginationData.records
    },
  },
  components: {
    HeaderTee,
    Calender,
    PaceDisruptorsTable,
    PaceDisruptorsSettings,
    VueJsonToCsv,
    SideBar,
  },
}
</script>

<style scoped>

.calendar-pd {
  padding: 0 8px 0 8px !important;

}
.interaction-csv:disabled{
  background: #6d6d6d !important;
  border-radius: 4px !important;
  width: 144px !important;
  border: none !important;
  color: #fff !important;
}

.pace-disruptors .interaction-row {
  align-items: center;
  display: flex;
  padding: 0px 0px 8px 0px;
  justify-content: flex-end;
}

.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}

.pace-disruptors {
  padding: 0;
  background-color: #1e1e1e;
  color: #fff;
  height: 100vh;
  overflow: hidden;
  position: fixed;
  width: 100%;
}

.container-main-interactions {
  height: 100vh;
  overflow: hidden;
}

.interaction-main-head {
  padding: 0 !important;
  height: 100vh;
  overflow: hidden;
  padding-top: 70px !important;
}

.el-header {
  padding: 0;
  height: auto !important;
  position: fixed;
  width: 100%;
  z-index: 999;
}

.interaction-heading p {
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 500;
  font-size: 24px;
  line-height: 100%;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0px !important;
  padding-left: 10px !important;
}

.interact-breadcrumbs-main {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.interaction-breadcrumbs {
  color: #ffffff;
}

.interaction-inner {
  color: #89bf40;
}

.demo-input-suffix {
  margin-bottom: 5px;
}

.pace-disruptors .interaction-row {
  align-items: center;
  display: flex;
  padding: 0px 0px 18px 0px;
  justify-content: flex-end;
}

.interaction-search >>> input {
  background-color: #222222 !important;
  border: none;
  color: #fff;
  border-radius: 4px;
  height: 36px;
  padding-left: 35px !important;
}

.interaction-search >>> .el-input__prefix {
  color: #888;
}

::v-deep .demo-input-suffix .el-input__inner::-webkit-input-placeholder {
  color: #919191;
}

.table-container {
  margin-top: 0px;
}

.content-container {
  width: 95%;
  margin: 0 auto;
}

.table-row {
  margin-top: 20px;
  clear: both;
}

.page-selector-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 100%;
  padding-left: 10px;
}

/* Ensure consistent alignment on both tabs */
.settings-container {
  margin-top: 10px;
}

.page-selector-rocker {
  display: flex;
  background: #222222;
  border-radius: 4px;
  width: fit-content;
  height: 40px;
  margin: 0;
  padding: 5px;
}

.page-selector-btn {
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  padding: 6px 15px;
  font-style: normal;
  font-size: 14px;
  font-weight: 400;
  color: #fff;
  text-align: center;
}

.active-tab {
  font-weight: 600 !important;
  background: #6d6d6d;
}

.settings-placeholder {
  background: #222222;
  border-radius: 10px;
  padding: 20px;
  color: #fff;
  text-align: center;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .interaction-row {
    flex-direction: column;
  }
}
</style>
