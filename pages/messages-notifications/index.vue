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
        <el-row :gutter="10" class="usermanagement-row alerts-row">
          
          <div class="w-100 alignment-subhead-active" style="margin: 0 25px;">
            
            <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="14">
              <div class="grid-content bg-purple interaction-heading">
                <p> Messages & Notifications </p>
              </div>
            </el-col>
          </div>

          <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="5" class="p-0">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix notification-search-box">
                <el-input placeholder="Search" class="notifications-search interaction-search" v-model="searchOption">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="interaction-row hide-alert">

          <div class="w-100 alignment-subhead-active" style="margin: 0 25px;">
            <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="14">
              <div class="grid-content bg-purple interaction-heading">
                
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5" class="m-0">
              <div class="alerts-csv-center-txt ">
                
                <el-button  class="interaction-csv" @click="exportCsvData">
                  <img src="~@/assests/icons/upload-csv.svg" alt="" />
                  Export CSV
                </el-button>
              
              </div>
            </el-col>
          </div>
          <!-- <div style="width: 40px"></div> -->
          <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="5" class="p-0">
            <div class="grid-content bg-purple-light caldender-arrow-notification m-0">
              <calendar class="notifications-calander" @dateSelected="handleDateSelected"  />
            </div>
          </el-col>
        </el-row>
        <MessagesAndNotifications 
          :startDate="selectedStartDate" 
          :endDate="selectedEndDate" 
          :exportString="exportString" 
          @notifications-updated="handleNotificationsUpdated" 
          :searchOption="searchOption"
          :currentDateOff="setTodayDate"
          />
      </el-main>
    </el-container>
  </div>
</template>

<script>
import VueJsonToCsv from 'vue-json-to-csv'
import MessagesAndNotifications from '../../components/messages-notifications/table.vue'
import calendar from '../../components/messages-notifications/calendar.vue'
import HeaderTee from '../../components/header/HeaderTee.vue'
import SideBar from '../../components/main-menu/SideBar.vue'
import '../../assests/css/interactions.css'
export default {
  data: () => ({
    isShow: false,
    allNotifications: [],
    searchOption: '',
    selectedStartDate: '', 
    selectedEndDate: '',
    exportString: '',
    setTodayDate : true,
    disableCSVBtn : true,
    LocalData : true,
    csvToExport : [],
  }),
  components: {
    MessagesAndNotifications,
    calendar,
    HeaderTee,
    SideBar,
    VueJsonToCsv,
  },
  mounted(){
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
  methods: {
    
    // async handleNotificationsUpdated(data) {   
    //    let url = data.Url
    //   const params = new URLSearchParams({
    //     startDate : data.startDate,
    //     endDate:data.endDate,
    //     page: data.page,
    //     records: data.records,
    //     searchString : data.searchString,
    //     sort :data.sort,
    //     action : 'export'
    //   });
    //    url += '?' + params.toString();
    //     const res = await this.$axios.$get(url);
    //      this.allNotifications = []
    //     this.allNotifications = await this.parseCSV(res);
    //     this.disableCSVBtn = false;
    //   // this.allNotifications = notifications
    //   // if (this.allNotifications!=undefined) {
    //   //     return this.allNotifications ? this.allNotifications : ['No data available']
    //   //   } else {
    //   //     return ['No data available'];
    //   //   }
    // },
//     parseCSV(csvString) {
//  // Split the CSV string into rows
//     const rows = csvString.trim().split('\n');
    
//     // Extract headers from the first row without removing spaces
//     const headers = rows.shift().split(',').map(header => header.trim());
    
//     // Initialize an array to store the result objects
//     const result = [];
    
//     // Process each row
//     rows.forEach(row => {
//       // Split each row into values
//       const values = row.split(',');
      
//       // Create an object with headers as keys and values as values
//       const obj = {};
//       headers.forEach((header, index) => {
//         if (header === 'Date & Time'){
//            obj['date'] = values[index].trim();

//         }else{
//            obj[header] = values[index] ? values[index].trim() : '';
//         }
//       });
      
//       // Push the object to the result array
//       result.push(obj);
//     });
    
//     console.log(result);
//     return result;
//     },
    //---------- Handle the dateSelected event from the calendar -------------
    handleDateSelected(dateData) {
        this.selectedStartDate = dateData.startDate
        this.selectedEndDate = dateData.endDate
        console.log("###########");
        this.setTodayDate = false;
    },
    async exportCsvData() {
      try {
        let startDate, endDate;
        if (this.setTodayDate) {
          const today = new Date();
          const formattedDate = today.toISOString().split('T')[0];
          startDate = formattedDate;
          endDate = formattedDate;
        } else {
          startDate = this.selectedStartDate;
          endDate = this.selectedEndDate;
        }

        const baseUrl = this.$auth.$storage.getLocalStorage('baseUrl');
        const params = new URLSearchParams({
          startDate,
          endDate,
          action: 'export'
        });

        const url = `${baseUrl}/usernotification/notifications?${params.toString()}`;
        const res = await this.$axios.$get(url);
        this.csvToExport = this.parseCSV(res);

        this.downloadCsv(this.csvToExport);
      } catch (err) {
        console.error("Error exporting CSV:", err);
      }
    },
    parseCSV(csvString) {
      const rows = csvString.trim().split("\n");
      const headers = rows.shift().split(",").map((header) => header.trim().replace(/\s+/g, ""));
      const result = [];
      rows.forEach((row) => {
        const values = row.split(",");
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = values[index] ? values[index].trim() : "";
        });
        result.push(obj);
      });
      return result;
    },
    downloadCsv(data) {
      // Convert data to CSV string
      const headers = Object.keys(data[0]).join(",");
      const rows = data.map((row) =>
        Object.values(row).map((value) => `"${value}"`).join(",")
      );
      const csvString = [headers, ...rows].join("\n");

      // Create a Blob and download
      const blob = new Blob([csvString], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Notifications.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    handleSuccess(val) {
    },
    handleError(val) {

    },
  }
}
</script>
<style scoped>
:disabled {
  background: #6d6d6d;
  border-radius: 4px;
  width: 144px;
  border: none;
  color: #fff;
}

:disabled:hover {
  background: #6d6d6d;
  /* Add any specific hover styles here if needed */
}
.alerts-csv-center-txt{
  height: 35px;
  float: right;
}
</style>
