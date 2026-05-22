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
        <template>
          <div>
            <div class="p-3 flex flex-col lg:flex flex-row justify-between md:flex flex-row justify-between items-start md:items-center">
              <div class="align-breadcrumb-head flex items-center w-full md:w-1/2">
                <h4 class="text-light">{{ eventName }}</h4>
              </div>
              <div class="flex justify-end w-full md:w-1/2 mt-2 md:mt-0" style="display:flex; justify-content: end">
                <b-breadcrumb :items="items" class="custom-breadcrumb breadcrumb-item active" style="padding-top: 5px;"></b-breadcrumb>
              </div>
            </div>
          </div>
        </template>

        <div class="order-status" >
          <div class="kitchen header-text">
            <div>
              <h4 class="align-breadcrumb-head" style="font-family: Barlow Condensed;">Rounds</h4>
            </div>
            <div class="flex flex-row justify-center items-center gap-2 mt-2 md:mt-0" style="display:flex;">
              <div>
                <h6 style="font-family: Barlow Condensed;">Show Complete</h6>
              </div>
              <div>
                <label class="switch me-3">
                  <input
                    id="checkbox"
                    v-model="showComplete"
                    type="checkbox"
                  />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
            </div>
            </div>
          </div>
        </div>
        <div class="table-wrapper overflow-auto h-full">
          <!-- <div> -->
            <el-table :data="filteredRounds" style="width: 100%" stripe @sort-change="handleSortChange">
              <el-table-column label="Active" width="150px">
                <template slot-scope="scope">
                  <label class="switch">
                    <input type="checkbox"
                          :disabled="isPreviousDate"
                          :id="'active-switch-' + scope.$index"
                          :checked="scope.row.active"
                          @change="handleActiveChange(scope.row)" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee-on" v-if="scope.row.active">On</span>
                      <span class="switch-button-tee-off" v-else>Off</span>
                    </span>
                  </label>
                </template>
              </el-table-column>
              <el-table-column width="300px" prop="name" label="Name" sortable :sort-orders="['ascending', 'descending']">
                <template slot="header" slot-scope="scope">
                  <span>
                    {{ scope.column.label }}
                    <img
                      src="~@/assests/icons/arrow-interactions.svg"
                      alt=""
                      class="margin-left-arrow"
                      :class="[
                        isRotateClassApply === 'name' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'
                      ]"
                    />
                  </span>
                </template>
              </el-table-column>
              <el-table-column width="300px" prop="date" label="Date" sortable :sort-orders="['ascending', 'descending']">
                <template slot="header" slot-scope="scope">
                  <span>
                    {{ scope.column.label }}
                    <img
                      src="~@/assests/icons/arrow-interactions.svg"
                      alt=""
                      class="margin-left-arrow"
                      :class="[
                        isRotateClassApply === 'name' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'
                      ]"
                    />
                  </span>
                </template>
              </el-table-column>
              <el-table-column width="300px" prop="status" label="Status" sortable :sort-orders="['ascending', 'descending']"></el-table-column>
              <el-table-column
                  prop="action"
                  label="Action"
                  width="300px"
                  :sort-orders="['ascending', 'descending', null]"
                >
                  <template slot="header" slot-scope="scope">
                    <span>{{ scope.column.label }} </span>
                  </template>
                  <template slot-scope="scope">
                    <div class="action-container">
                      <span class="action-edit green-text" @click="showEditRoundModal(scope.row)">Edit</span>
                      <nuxt-link target="_blank" class="action-leaderboard green-text" :to="{ path: `/golf-genius-rounds/leaderboard/${scope.row.id}`, query: { eventName: eventName } }">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="15px" height="15px" style="fill: #89bf40;">
                          <!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
                          <path d="M64 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM64 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zm48-208a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/>
                        </svg>
                        Leaderboard
                      </nuxt-link>
                    </div>
                  </template>
                </el-table-column>
            </el-table>
          <!-- </div> -->
        </div>
        <el-pagination
          :current-page="currentPage"
          :total="totalRecords"
          @current-change="handleCurrentChange"
          @size-change="handleSizeChange"
          :pager-count="4"
          :page-sizes="[5,10,50,100,200,300,400]"
          layout="prev, pager, next, sizes"
          :page-size="pageSize"
        >
      </el-pagination>
      </b-container>
      <div class="widget-overlay" v-if="getIsLoading">
        <div class="center-overlay">
          <WhiteLoaderIcon />
        </div>
      </div>
    </div>
    <EditRoundModal
        :editDialogVisible="editRoundModalVisible"
        @closeEditModal="editRoundModalVisible = false"
        @roundUpdated="handleRoundUpdated"
        :roundData="selectedRoundData"
        :eventName="eventName"
      />
  </div>
</template>

<script>
import axios from 'axios';
import GolfGeniusCalendar from '../../components/golf-genius/GolfGeniusCalendar.vue'
import GolfGeniusTable from '../../components/golf-genius/GolfGeniusTable.vue'
import HeaderTee from '../../components/header/HeaderTee.vue'
import GolfGeniusBreadCrumb from '../../components/golf-genius/GolfGeniusBreadCrumb.vue'
import CardTeeTimesProps from '../../components/teetime/CardTeeTimesProps.vue'
import ShotGunFilters from '../../components/teetime/shotgunFilters.vue'
import SideBar from '../../components/main-menu/SideBar.vue'
import CustomLoader from '../../components/LoadingBar.vue'
import WhiteLoaderIcon from '../../components/svgs/WhiteLoaderIcon.vue'
import { mapGetters, mapActions, mapState } from 'vuex'
import EditRoundModal from '../../components/golf-genius/EditRoundModal.vue'
import '../../assests/css/teetime.css'
import '../../assests/css/variablegoaltimes.css'

export default {
  head: {
      title: 'Golf Genius Rounds',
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
    EditRoundModal
  },
  data() {
    return {
      editRoundModalVisible: false,
      selectedRoundData: null,
      isSmallScreen: false,
      shotgunDateData: [],
      textcard1: 'Auto Assign',
      isShow: false,
      isCustomVisible: false,
      isCaddieVisible: true,
      isSmallScreen: false,
      isSidebarOpen: false,
      textcard2: 'Sync Events',
      textcard3: 'Manual',
      subhead1: 'Toggle Auto Assign',
      subhead3: 'Clear Teesheet dd',
      cardoption1: 'On/Off',
      cardoption2: 'with Jones',
      cardoption3: '',
      buttontext: 'Sync Events',
      buttonTextCSV: 'Upload CSV',
      imgIcon: '~/assests/icons/add.png',
      roundsData: [],
      showComplete: false,
      isRotateClassApply: '',
      eventName: this.$route.query.eventName || '',
      currentPage: 1,
      pageSize: 10,
      totalRecords: 0,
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
      {
        text: 'Rounds',
        href: '#',
      },
    ],
    };
  },
  mounted() {
    this.checkScreenWidth()
    window.addEventListener('resize', this.checkScreenWidth)
    this.fetchRoundsData();
  },
  beforeUnmount() {
      window.removeEventListener('resize', this.checkScreenWidth);
    },
  methods: {
    handleSizeChange(size) {
      this.pageSize = size;
      this.fetchRoundsData();
    },
    
    handleCurrentChange(page) {
      this.currentPage = page;
      this.fetchRoundsData();
    },
    handleSortChange({ column, prop, order }) {
      console.log(`Sorted by ${prop} in ${order} order`);
    },
    handleRoundUpdated(updatedRound) {
      console.log('Round was updated', updatedRound);
      this.fetchRoundsData(); 
    },
    showEditRoundModal(round) {
      this.selectedRoundData = round;
      this.editRoundModalVisible = true;
      this.$emit('openEditRound', { roundData: round, eventName: this.eventName }); 
    },
    goToLeaderboard(roundId) {
      this.$router.push({ path: `/leaderboard/${roundId}` });
    },
    handleActiveChange(row) {
      row.active = !row.active;
      console.log('Active status for', row.name, 'changed to:', row.active);
    },
    async fetchRoundsData() {
      const token = this.$auth.$storage.getLocalStorage('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      this.isLoading = true;
      try {
        const eventId = this.$route.params.eventId;
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/golfgenius/events/${eventId}/rounds`, {
          params: { 
            page: this.currentPage, 
            records: this.pageSize, 
            sort: '' 
          }
        });
        if (response && response.data && Array.isArray(response.data)) {
          this.roundsData = response.data;
          // Make sure your API returns total records count for pagination
          this.totalRecords = response.total || response.data.length;
        } else {
          console.error('Unexpected response structure:', response);
        }
      } catch (error) {
        console.error('Error fetching rounds:', error);
        this.errorMessage = 'Failed to fetch rounds. Please try again.';
      } finally {
        this.isLoading = false;
      }
    },
    checkScreenWidth() {
      this.isSmallScreen = window.innerWidth < 768;
    },
    sidebarCollapsedHandler() {
      this.isSidebarOpen = false;
    },
    sidebarNotCollapsedHandler() {
      this.isSidebarOpen = true;
    }
  },
  computed: {
    filteredRounds() {
      if (this.showComplete) {
        return this.roundsData.filter(round => round.status === 'Completed');
      }
      return this.roundsData;
    },
  }
};
</script>


<style scoped>

.action-container {
  display: flex;
  justify-content: space-evenly; 
  align-items: center; 
}

.action-leaderboard a {
  text-decoration: none; 
}

.action-leaderboard, .action-leaderboard a {
  text-decoration: none; 
  color: inherit;
}

.action-leaderboard {
  text-decoration: none; 
}

.green-text {
  color: #89bf40;
}

.sync-events-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

  @media (min-width: 992px) {


::v-deep .swith-dialog {
  padding-bottom: 10px !important;
}


    .sync-events-block {
      max-width: 250px; 
    }

    .order-md-3 {
      order: 3;
    }

    .order-md-1 {
      order: 1;
    }

    .order-md-2 {
      order: 2;
    }
  }

  .save-undo-shotgun {
    display: flex;
    justify-content: flex-end;
    margin-right: 50px;
  }
  @media screen and (max-width: 991px) and (min-width: 350px) {
  
  
  }
  
  .hidden-on-small-screen {
    display: none !important;
  }

  .card-header {
    color: #fff;
    font-family: Roboto;
    font-size: 16px !important;
    font-style: normal;
    font-weight: 600;
    line-height: 100%;
    text-transform: capitalize;
  }
  
  .teetime-main,
  .vertical-navbar {
    height: 100% !important;
  }


::v-deep .swith-dialog {
  padding-bottom: 10px !important;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
  /* height: 18px; */
}
::v-deep .swith-dialog .el-switch__core:after {
  /* height: 14px; */
}
.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}
.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}
.switch-button-tee-on {
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}
.switch-button-tee-off {
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}
.switch input:checked + .slider {
  background-color: #89bf40;
}
.switch input:checked + .slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}
.switch .slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}
.switch .slider.round {
  border-radius: 34px;
  width: 50px !important;
  height: 25px !important;
}
.switch .slider.round:before {
  border-radius: 50%;
}
.switch-button-tee {
  top: 1px !important;
}

.h-20 {
  height: 20%;
}

.order-status {
  background-color: #222;
  padding-inline: 15px;
  padding-top: 10px;
  border-radius: 10px 10px 0px 0px !important;
  height: 10%;
}

@media(max-width: 767px){
  .order-status{
    height: 20%;
  }
}

.header-text {
  display: flex;
  justify-content: space-between;
  color: white;
  flex-direction: row;
}

@media (max-width: 767px) {
  .header-text {
    flex-direction: column;
  }
}

.order-status .header-text {
  display: flex;
  justify-content: space-between;
  color: white;
}

@media only screen and (max-width: 991px) and (min-width: 350px) {
  .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  .table-wrapper {
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}

.el-table{
  border-radius: 0px !important;
  padding: 0px 7px 0px 7px;
}

.kitchen .switch-button-tee-off {
  right: -4px;
  top: -24px;
}
.pagination-container {
  background-color: #fff;
  padding: 15px;
  display: flex;
  justify-content: flex-end;
}
  </style>