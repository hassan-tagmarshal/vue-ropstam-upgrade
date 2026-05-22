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
            
          <div>
            <div class="p-3 flex flex-col lg:flex flex-row justify-between md:flex flex-row justify-between items-start md:items-center">
              <div class="align-breadcrumb-head flex items-center w-full md:w-1/2">
                <h4 class="text-light">{{ eventName }}</h4>
              </div>
              <div class="md:w-1/2 lg:w-1/2 sm:w-1/2 w-1/2 flex justify-end mt-2 md:mt-0 ">
                <template>
                  <div class="flex justify-end w-full md:w-1/2 mt-2 md:mt-0 mr-16 md:mr-0" style="display:flex; justify-content: end; margin-right: 4.5rem;">
                    <b-breadcrumb :items="items" class="custom-breadcrumb breadcrumb-item active" style="padding-top: 5px;"></b-breadcrumb>
                  </div>
                </template>
              </div>
            </div>
          </div>

            <div class="table-wrapper time-schedule-wrap order-status">
              <div class="kitchen header-text">
                <h4 style="font-weight: 700; font-family: Barlow Condensed;">Leaderboard</h4>
                <div
                  class="d-flex"
                  style="
                    justify-content: center;
                    align-items: baseline;
                    gap: 5px;
                  "
                >
                </div>
              </div>
            </div>

            <!--TABLE-->
          <div class="table-wrapper">  
            <b-row>
              <div class="leaderboard-container">
                <div class="scrollable-table-container">
                  <div v-html="leaderboardData"></div>
                </div>
              </div>
            </b-row>
          </div>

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

  import GolfGeniusBreadCrumb from '~/components/golf-genius/GolfGeniusBreadCrumb.vue'
  import SideBar from '~/components/main-menu/SideBar.vue'
  import WhiteLoaderIcon from '~/components/svgs/WhiteLoaderIcon.vue'
  import { mapGetters, mapActions, mapState } from 'vuex'
  import '~/assests/css/teetime.css'
  import '~/assests/css/variablegoaltimes.css'
  import axios from 'axios';

  export default {
  data() {
    return {
      leaderboardData: null,
      isShow: true,
      eventName: this.$route.query.eventName || '',
      isLoading: false,
      items: [
        { text: 'Management', href: '#' },
        { text: 'Golf Genius', href: '#' },
        { text: 'Events', href: '#' },
        { text: 'Rounds', href: '#' },
        { text: 'Leaderboard', href: '#' },
      ],
    };
  },
  components: {
    GolfGeniusBreadCrumb,
    SideBar,
    WhiteLoaderIcon,
  },
  mounted() {
    this.fetchLeaderboardData();
  },
  methods: {
    async fetchLeaderboardData() {
      const token = this.$auth.$storage.getLocalStorage('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      this.isLoading = true;
      try {
        const response = await this.$axios.get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/golfgenius/rounds/${this.$route.params.roundId}/leaderboards`, { headers });
        this.leaderboardData = response.data;
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
        this.leaderboardData = null;
      } finally {
        this.isLoading = false;
      }
    },
    sidebarCollapsedHandler() {
      this.isSidebarOpen = false;
    },
    sidebarNotCollapsedHandler() {
      this.isSidebarOpen = true;
    }
  },
};
</script>
  
  <style>

    .result_scope th {
        color: white; 
    }

    .result_scope th {
        /* background-color: #4a4a4a; */
        padding: 10px; 
        border-bottom: 2px solid #353535; 
    }

  .table-responsive {
      width: 100%;
      overflow-x: auto; 
  }
  
  .result_scope{
      width: 100%;
  }
  
  .pos {
      width: 10%;
      padding-left: 25px;
  }
  
  .name {
      width: 50%; 
  }
  
  .score {
      width: 20%; 
  }
  
  .total {
      width: 20%; 
  }
  
  .aggregate-row.even, .aggregate-row.odd {
      color: white;
      font-family: Roboto;
      font-size: 14px;
      color: #fff;
      margin-left: 15px;
      padding-top: 15px;
  }
  
  .aggregate-row.even {
      background-color: #353535; 
      width: 95%;
  }
  
  .aggregate-row.even a, .aggregate-row.odd a {
      color: white;  
  }

  .thead{
    background-color: #222222 !important;
    position: sticky !important;
    z-index:1 !important;
  }

  .header {
    background-color: #222222 !important;
    position: sticky !important;
    z-index:1 !important;
  }
  
  .aggregate-row.odd {
      background-color: #222222;
  }
  
  .leaderboard-container {
      background: #222222;  
      padding: 0px 0px;  
      width: 95%;     
  }
  
  .teetime-main,
  .vertical-navbar {
      height: 100% !important;
  }

  .expand-all{
    display:none;
  }

  .row {
    margin-left: auto;
    margin-right: auto;
  }

  .order-status .header-text {
  display: flex;
  justify-content: space-between;
  color: white;
  background-color:#222222 !important;
  width: 95%;
  border-radius:10px 10px 0px 0px;
  padding-left: 32px;
  padding-top: 23px;
}

  @media only screen and (max-width: 991px) and (min-width: 350px) {
  .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  .table-wrapper {
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
    background-color:#222222 !important;
    width: 95%;
  }
}

.scrollable-table-container {
  max-height: 95vh; 
  overflow-y: auto;
}

.scrollable-table-container div.player {
  display: flex !important;
  padding: 5px;
}

.scrollable-table-container a.open-aggregate-details {
  padding: 5px;
  display: inline-block;
  white-space: normal;
  position: relative;
  border-right: 1px solid #8b8686; ;
}

.scrollable-table-container div.affiliation {
  padding: 5px;
  display: inline-block;
  white-space: normal;
  position: relative;
}
  </style>


