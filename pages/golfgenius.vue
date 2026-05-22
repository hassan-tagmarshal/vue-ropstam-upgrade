<template>
  <div class="teetime-main">
    <!-- Page Header Start -->
    <HeaderTee @sideBarToggle="isShow = !isShow" />
    <!-- Page Header End --> 

    <div class="vertical-navbar">
      <Transition duration="100" name="bounce">
        <SideBar class="main-display-item" v-if="isShow" ref="sidebar" @sidebarCollapsed="sidebarCollapsedHandler" @notSidebarCollapsed="sidebarNotCollapsedHandler" />
      </Transition>

      <b-container class="bv-example-row contain-teetime" fluid :class="{ 'hidden-on-small-screen': isMainMenuHidde }">
        <GolfGeniusBreadCrumb />

        <!-- Main Row for Sync Events, Calendar, and Search -->
        <b-row class="align-items-center justify-content-end">
          <!-- Sync Events Block -->
          <b-col :xs="24" :sm="12" :md="6" :lg="3" :xl="3" class="order-1 order-md-1 sync-events-block">
            <template>
              <b-breadcrumb :items="items" class="custom-breadcrumb justify-content-start breadcrumb-item active" style="padding-top: 5px;"></b-breadcrumb>
              <el-button @click.native="syncEvents" :disabled="disCsvBtn" class="interaction-csv m-0" type="file">
                <img :src="syncIcon" alt="" class="sync-icon" />
                Sync Events
              </el-button>
            </template>
          </b-col>

          <!-- Search Box and Calendar -->
          <b-col
            :xs="24"
            :sm="24"
            :md="6"
            :lg="3"
            :xl="3"
            class="order-2 order-md-2 my-2 my-md-0 custom-margin-right search-calendar-container"
          >
            <div>
              <el-input
                @keyup.native.enter="searchHistory"
                placeholder="Search Events"
                class="interaction-search"
                v-model="searchOption"
              >
                <template #prefix>
                  <i class="el-input__icon el-icon-search"></i>
                </template>
              </el-input>

              <!-- Calendar -->
              <div class="calendar-container">
                <GolfGeniusCalendar @dateChanged="handleDateChange" />
              </div>
            </div>
          </b-col>
        </b-row>

        <b-row>
          <b-container fluid>
            <GolfGeniusTable 
              class="golf-genius-table" 
              :eventsData="eventsData"
              :currentPage="currentPage"
              :pageSize="pageSize"
              :totalRecords="totalRecords"
              :isLoading="isLoading"
              @view-rounds="goToRoundsPage"
              @page-changed="handlePageChange"
              @sort-changed="handleSortChange"
              @page-size-changed="handlePageSizeChange"
            />
          </b-container>
        </b-row>
      </b-container>

      <div class="widget-overlay" v-if="getIsLoading">
        <div class="center-overlay">
          <WhiteLoaderIcon />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import GolfGeniusCalendar from '../components/golf-genius/GolfGeniusCalendar.vue'
import GolfGeniusTable from '../components/golf-genius/GolfGeniusTable.vue'
import HeaderTee from '../components/header/HeaderTee.vue'
import GolfGeniusBreadCrumb from '../components/golf-genius/GolfGeniusBreadCrumb.vue'
import CardTeeTimesProps from '../components/teetime/CardTeeTimesProps.vue'
import ShotGunFilters from '../components/teetime/shotgunFilters.vue'
import SideBar from '../components/main-menu/SideBar.vue'
import CustomLoader from '../components/LoadingBar.vue'
import WhiteLoaderIcon from '../components/svgs/WhiteLoaderIcon.vue'
import '../assests/css/golfgenius.css';


export default {
  head: {
    title: 'Golf Genius Events',
  },
  async mounted() {
    this.fetchGolfGeniusEvents();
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
  data: () => ({
    LocalData : true,
    searchOption: '',
    startDate: '',
    endDate: '',
    isSidebarOpen: false,
    syncIconStatic: require('../assests/icons/refresh.svg'),
    syncIconGif: require('../assests/icons/refresh.gif'),
    syncIcon: require('../assests/icons/refresh.svg'),
    shotgunDateData: [],
    textcard1: 'Auto Assign',
    isShow: false,
    textcard2: 'Sync Events',
    textcard3: 'Manual',
    buttontext: 'Sync Events',
    imgIcon: '~/assests/icons/add.png',
    currentPage: 1,
    pageSize: 10,
    totalRecords: 0,
    currentSort: 'name desc',
    isLoading: false,
    eventsData: [],
    items: [
      {
        text: 'Management',
        href: '#',
      },
      {
        text: 'Golf Genius',
        href: '#',
      },
      {
        text: 'Events',
        href: '#',
      },
    ],
    baseUrl: localStorage.getItem('baseUrl'),
    token: localStorage.getItem('token'),
  }),
  methods: {
    handleDateChange(selectedDate) {
      this.startDate = selectedDate.startDate;
      this.endDate = selectedDate.endDate;
      this.currentPage = 1; // Reset to first page when filtering
      this.fetchGolfGeniusEvents();
    },
    handlePageChange(newPage) {
      this.currentPage = newPage;
      this.fetchGolfGeniusEvents();
    },
    
    handleSortChange(sortString) {
      this.currentSort = sortString;
      this.currentPage = 1;
      this.fetchGolfGeniusEvents();
    },
    
    handlePageSizeChange(newSize) {
      this.pageSize = newSize;
      this.currentPage = 1; 
      this.fetchGolfGeniusEvents();
    },
    sidebarCollapsedHandler(toggle) {
      this.isSidebarOpen = !toggle
    },
    sidebarNotCollapsedHandler(toggle) {
        this.isSidebarOpen = !toggle
      },
    async goToRoundsPage(eventId) {
      this.$router.push({ name: 'GolfGeniusRounds', params: { eventId } });
      const response = await this.$axios.get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/golfgenius/rounds/${params.roundId}/leaderboards`);
    },
    async syncEvents() {
      this.syncIcon = this.syncIconGif;
      this.isLoading = true;
      const headers = {
        Authorization: `Bearer ${this.token}`,
      };
      const params = {
        startDate: '',
        endDate: '',
        page: 1,
        records: 10,
        sort: '',
      };

      try {
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/golfgenius/events/sync`, {
          params,
          headers,
          timeout: 120000,
        });
        
        this.eventsData = response.data;
        this.$vToastify.success("Events Synced Successfully!");
      } catch (error) {
        console.error('Error syncing events:', error);
        if (error.code === 'ECONNABORTED') {
          console.error('Request timed out:', error.message);
        }
      } finally {
        this.syncIcon = this.syncIconStatic;
        this.isLoading = false;
      }
    },

    async fetchGolfGeniusEvents() {
      this.isLoading = true;
      const token = this.$auth.$storage.getLocalStorage('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const params = {
        searchString: this.searchOption,
        startDate: this.startDate,
        endDate: this.endDate,
        page: this.currentPage,
        records: this.pageSize,
        sort: this.currentSort,   
      };

      try {
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/golfgenius/events`, { params, headers });
        
        // Update all the pagination data
        this.eventsData = response.data;
        this.totalRecords = response.totalRecords || 0; // Make sure your API returns totalRecords
        
      } catch (error) {
        console.error('Error fetching events data:', error);
      } finally {
        this.isLoading = false;
      }
    },
    searchHistory() {
      this.currentPage = 1; 
      this.fetchGolfGeniusEvents();
    },
  },
  watch: {
    searchOption: _.debounce(function () {
      this.currentPage = 1; 
      this.fetchGolfGeniusEvents();
    }, 300),
  },
  components: {
    HeaderTee,
    GolfGeniusBreadCrumb,
    CardTeeTimesProps,
    CustomLoader,
    SideBar,
    WhiteLoaderIcon,
    ShotGunFilters,
    GolfGeniusCalendar,
    GolfGeniusTable,
  },
};
</script>
<style scoped>
  .teetime-main,
  .vertical-navbar {
    height: 100% !important;
  }

  .sync-events-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: left;
  }

  @media (max-width: 767px) {
    .sync-events-block {
      margin-bottom: 10px;
    }
  }

  .search-calendar-container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    width: 100%; 
  }

  .interaction-search {
    width: 100%;
    margin-bottom: 10px;
  }

  .calendar-container {
    width: 100%;
  }

  @media (min-width: 768px) {
    .search-calendar-container {
      width: 22%; 
    }
  }

  .custom-margin-right {
    margin-right: 0;
  }

  .breadcrumb-item.active {
    font-size: 12px !important;
  }

  .hidden-on-small-screen {
    display: none !important;
  }

  .calender-change {
    padding-top: 18px;
  }

  .interaction-csv {
    background: #89bf40 !important;
    border-radius: 4px !important;
    width: 144px !important;
    border: none !important;
    color: #fff !important;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .interaction-csv img {
    margin-right: 8px;
  }

  .sync-icon {
    width: 25px;
    height: 25px;
  }

  .golf-genius-table {
    margin-top: 35px;
  }
</style>
