<template>
  <div class="interaction-main">
    <!-- Container for main interactions -->
    <el-container class="container-main-interactions">
      <!-- Header component with sidebar toggle -->
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>

      <!-- Sidebar component with transition effect -->
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>

      <!-- Main content area -->
      <el-main class="interaction-main-head">
        <el-row :gutter="10" class="usermanagement-row alerts-row">
          <!-- Heading section -->
          <div class="w-100 alignment-subhead-active">
            <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="14">
              <div class="grid-content bg-purple interaction-heading" v-show="activetab === 1">
                <p>Player Experience Tracker</p>
              </div>

              <div class="grid-content bg-purple interaction-heading" v-if="activetab === 2">
                <p>Player Experience Tracker</p>
              </div>
            </el-col>
          </div>

          <!-- Breadcrumbs for navigation -->
          <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5">
            <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main" v-show="activetab === 1">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">
                  Management
                </el-breadcrumb-item>
                <el-breadcrumb-item :to="{ path: '/player-experience-tracker' }" class="interaction-inner">
                  Player Experience Tracker
                </el-breadcrumb-item>
              </el-breadcrumb>
            </div>

            <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main" v-if="activetab === 2">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">
                  Management
                </el-breadcrumb-item>
                <el-breadcrumb-item :to="{ path: '/player-experience-tracker' }" class="interaction-inner">
                  Player Experience Tracker
                </el-breadcrumb-item>
              </el-breadcrumb>
            </div>
          </el-col>

          <!-- Search input box -->
          <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="5" class="p-0">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix notification-search-box">
                <el-input placeholder="Search All Columns" class="notifications-search interaction-search"
                  v-model="searchOption">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="interaction-row hide-alert">
          <!-- Export CSV button and calendar component -->
          <div class="w-100 alignment-subhead-active" style="margin: 0 25px">
            <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="14">
              <div class="grid-content bg-purple interaction-heading">
                <!-- Empty section for future content -->
                <div class="" style="padding: 0px !important">
                  <div class="d-flex profile-tab tabs">
                    <span class="profile-tab-btn" @click="activetab = 1"
                      :class="{ 'active-table-profile': activetab === 1 }">History</span>
                    <span class="border-right"></span>
                    <span class="profile-tab-btn" @click="activetab = 2"
                      :class="{ 'active-table-profile': activetab === 2 }">Waivers</span>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5" class="m-0">
              <div class="alerts-csv-center-txt">
                <!-- VueJsonToCsv component for exporting data to CSV -->

                <el-button :disabled="disableCSVBtn" class="interaction-csv" @click="generateCSV">
                  <img src="~@/assests/icons/upload-csv.svg" alt="Export CSV" />
                  Export CSV
                </el-button>

              </div>
            </el-col>
          </div>

          <!-- Calendar component for date selection -->
          <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="5" >
            <div class="grid-content bg-purple-light caldender-arrow-notification m-0">
              <calendar class="notifications-calander" @dateSelected="handleDateSelected" />
            </div>
          </el-col>
        </el-row>

        <div>
          <div v-show="activetab === 1" class="tabcontent-profiile">
            <!-- Table component to display experience data -->
            <HistoryTable :startDate="selectedStartDate" :endDate="selectedEndDate" :exportString="exportString"
              @notifications-updated="handleNotificationsUpdated" :searchOption="searchOption"
              :currentDateOff="setTodayDate" />
          </div>
          <div v-if="activetab === 2" class="tabcontent-profiile">
            <WaiverTable />
          </div>
        </div>

      </el-main>
    </el-container>
  </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import HistoryTable from "../../components/player-experience-tracker/HistoryTable.vue";
import calendar from "../../components/player-experience-tracker/calendar.vue";
import HeaderTee from "../../components/header/HeaderTee.vue";
import WaiverTable from "../../components/player-experience-tracker/WaiverTable.vue";
import SideBar from "../../components/main-menu/SideBar.vue";
import { mapActions, mapGetters } from "vuex";

export default {
  props: ['jsonData', 'labels'],

  data: () => ({
    isShow: false, // Flag for sidebar visibility
    searchOption: "", // Search query string
    selectedStartDate: "", // Selected start date
    selectedEndDate: "", // Selected end date
    exportString: "", // Export string for CSV
    setTodayDate: true, // Flag to set today's date
    disableCSVBtn: false, // Flag to disable CSV export button
    LocalData: true, // Flag for local data usage
    activetab: 1,

  }),
  components: {
    HistoryTable,
    calendar,
    HeaderTee,
    SideBar,
    WaiverTable,
    VueJsonToCsv,
  },
  watch: {
    activetab(newVal, oldVal) {
      if (newVal !== oldVal && newVal === 1) {

      }
    },
  },
  computed: {
    ...mapGetters({
      tableData: "playerExperience/tableData", // Getter for table data from Vuex store
    }),
    ...mapGetters('playerExperience', ['tableData', 'fromDate', 'toDate', 'totalRecords', 'entryFields']),
  },
  mounted() {
    const thisVeryDay = new Date().toISOString().slice(0, 10);
    // const startDate = new Date(new Date().setFullYear(new Date().getFullYear() - 1)).toISOString().split('T')[0]
    this.$store.commit('playerExperience/SET_FROMDATE', thisVeryDay )
    this.$store.commit('playerExperience/SET_TODATE', thisVeryDay);
    const vm = this;

    // Handle page reload event
    window.onload = function () {
      if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
      }
    };

    // Update Vuex store with local sidebar data status
    if (this.LocalData === false) {
      this.$store.commit("mapDashboard/commitAllowLocalSidebarData", false);
    }

    const data = {
      from: this.selectedStartDate || this.fromDate,
      to: this.selectedEndDate || this.toDate,
      page: 1,
      records: 10,
      sort: "date asc",
    };
    this.fetchTABLEDATA(data);
  },
  methods: {
    ...mapActions({
      fetchTABLEDATA: "playerExperience/fetchTABLEDATA", // Action to fetch table data
    }),

    generateCSV() {
      // Get page size from HistoryTable component
      const pageSize = this.totalRecords || 999999 // Use total records count instead
      // Dispatch the action to fetch table data before exporting CSV
      this.$store.dispatch('playerExperience/fetchTABLEDATA', {
        from: this.fromDate,
        to: this.toDate,
        page: 1,
        records: pageSize,
        sort: 'date asc',
        action: 'export'
      }).then((response) => {
        // Ensure the response has data

        if (!response || !response.data ) {
          console.error('No data available for CSV export.');
          return;
        }

        // Once the data is fetched, create a Blob for CSV export
        const csvData = response.data; // Use the fetched data
        const csvContent = this.convertToCSV(csvData); // Convert data to CSV format

        // Create a blob from the CSV content
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);

        // Create a link to download the CSV file
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `experience-tracker-${this.$store.state.playerExperience.fromDate}-to-${this.$store.state.playerExperience.toDate}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();

        // Revoke the object URL after download to free up memory
        window.URL.revokeObjectURL(url);
      }).catch((error) => {
        console.error('Error during CSV export:', error);
      });
    },
    convertToCSV(data) {
      // Define CSV headers to match your table structure exactly
      const headers = [
        'ID',
        'Tag Number', 
        'Date',
        'Tee',
        'Halfway Rating',
        'Round End Rating',
        'Waiver Signed',
        'Player 1 Name',
        'Player 1 Phone Number',
        'Player 1 Email', 
        'Player 1 Zip Code',
        'Player 2 Name',
        'Player 2 Phone Number',
        'Player 2 Email',
        'Player 2 Zip Code'
      ];

      // Start with headers
      const csvRows = [headers.join(',')];

      // Process each row
      data.forEach(item => {
        // Helper function to safely get nested values
        const getNestedValue = (obj, path, defaultValue = '') => {
          return path.split('.').reduce((current, key) => {
            return current && current[key] !== undefined ? current[key] : defaultValue;
          }, obj);
        };

        // Helper function to format phone number with country code
        const formatPhoneNumber = (phoneNumber, countryCode = '+1') => {
          if (!phoneNumber) return '';
          // Remove any existing country code or special characters
          const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
          // Add country code if it's a valid US number (10 digits)
          if (cleanNumber.length === 10) {
            return `${countryCode}${cleanNumber}`;
          }
          return phoneNumber; // Return as-is if format is unclear
        };

        // Build each row with all player data
        const row = [
          item.id || '',
          getNestedValue(item, 'tag.number'),
          item.date || '',
          item.tee || '',
          getNestedValue(item, 'halfway.rating'),
          getNestedValue(item, 'roundEnd.rating'),
          item.waiverSigned || '',
          
          // Player 1 data - try multiple possible field names
          getNestedValue(item, 'dataEntryFields.player1_name') || 
          getNestedValue(item, 'dataEntryFields.fullName') || '',
          
          formatPhoneNumber(
            getNestedValue(item, 'dataEntryFields.player1_phone') ||
            getNestedValue(item, 'dataEntryFields.phoneNumber')
          ),
          
          getNestedValue(item, 'dataEntryFields.player1_email') ||
          getNestedValue(item, 'dataEntryFields.email') || '',
          
          getNestedValue(item, 'dataEntryFields.player1_zipCode') ||
          getNestedValue(item, 'dataEntryFields.zipcode') || '',
          
          // Player 2 data
          getNestedValue(item, 'dataEntryFields.player2_name'),
          formatPhoneNumber(getNestedValue(item, 'dataEntryFields.player2_phone')),
          getNestedValue(item, 'dataEntryFields.player2_email'),
          getNestedValue(item, 'dataEntryFields.player2_zipCode')
        ];

        // Escape any commas in the data by wrapping in quotes
        const escapedRow = row.map(field => {
          const stringField = String(field);
          if (stringField.includes(',') || stringField.includes('"') || stringField.includes('\n')) {
            return `"${stringField.replace(/"/g, '""')}"`;
          }
          return stringField;
        });

        csvRows.push(escapedRow.join(','));
      });

      return csvRows.join('\n');
    },
    // convertToCSV(data) {
    //   const csvRows = [];

    //   // Get the headers from the keys of the first object
    //   const headers = Object.keys(data[0]);
    //   csvRows.push(headers.join(','));

    //   // Loop through the data and create CSV rows
    //   for (const row of data) {
    //     const values = headers.map(header => row[header]);
    //     csvRows.push(values.join(','));
    //   }

    //   return csvRows.join('\n');
    // },
    // async downloadCSV() {
    //   try {
    //     // Fetch data
    //     const response = await this.fetchTABLEDATA({
    //       from: this.selectedStartDate || this.$store.getters['playerExperience/fromDate'],
    //       to: this.selectedEndDate || this.$store.getters['playerExperience/toDate'],
    //       page: 1,
    //       records: this.$store.getters['playerExperience/totalRecords'],
    //       sort: 'date asc',
    //     });

    //     // Log data
    //     console.log('Data for export:', response.data);

    //     if (response && response.data && response.data.length > 0) {
    //       const jsonData = response.data;
    //       this.$refs.csvExporter.jsonData = jsonData;
    //       this.$refs.csvExporter.generateCSV();
    //     } else {
    //       console.warn('No data available for export.');
    //     }
    //   } catch (error) {
    //     console.error('Error exporting data:', error);
    //   }
    // },
    handleNotificationsUpdated(data) {
      // Update table data based on new notification data
      this.fetchTABLEDATA({
        from: data.startDate || "currentDate",
        to: data.endDate || "currentDate",
        page: data.page,
        records: data.records,
        sort: data.sort,
      });
    },
    handleDateSelected(dateData) {
      // Handle date selection and fetch data
      this.selectedStartDate = dateData.startDate;
      this.selectedEndDate = dateData.endDate;
      this.setTodayDate = false;
      this.fetchTABLEDATA({
        from: dateData.startDate,
        to: dateData.endDate,
      });
    },
    parseCSV(csvString) {
      // Convert CSV string to JSON
      const rows = csvString.trim().split("\n");
      const headers = rows
        .shift()
        .split(",")
        .map((header) => header.trim());
      const result = [];
      rows.forEach((row) => {
        const values = row.split(",");
        const obj = {};
        headers.forEach((header, index) => {
          if (header === "Date & Time") {
            obj["date"] = values[index].trim();
          } else {
            obj[header] = values[index] ? values[index].trim() : "";
          }
        });
        result.push(obj);
      });
      console.log(result);
      return result;
    },
  },
};
</script>
<style scoped>
/* Style for disabled elements (e.g., CSV export button) */
:disabled {
  background: #6d6d6d;
  border-radius: 4px;
  width: 144px;
  border: none;
  color: #fff;
}

/* Style for disabled elements on hover */
:disabled:hover {
  background: #6d6d6d;
  /* Add any specific hover styles here if needed */
}

/* Style for the CSV export button container */
.alerts-csv-center-txt {
  height: 35px;
  float: right;
}

.profile-tab {
  display: flex;
  max-width: 310px;
  min-width: 271px;
  width: 100%;
  padding: 5px;
  background: hsl(0, 0%, 13%);
  border-radius: 4px;
}

.active-table-profile {
  font-weight: 600 !important;
  background: #6d6d6d;
}

.profile-tab-btn {
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  width: 100%;
  font-style: normal;
  font-size: 14px;
  font-weight: 400 !important;
  border: none;
  line-height: 14px !important;
  padding: 5px !important;
  color: #fff;
  text-align: center;
}

/* Style for breadcrumbs container */
.usermanagement-breadcrumbs-main {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 13px !important;
}
@media screen and (min-device-width: 365px) and (max-device-width: 991px) {
  .alerts-csv-center-txt {
    position: relative;
    right: 0px;
    margin-top: 10px;
    width: 100%;
  }
  .alerts-csv-center-txt .interaction-csv{
    width: 100% !important;
  }
}
</style>
