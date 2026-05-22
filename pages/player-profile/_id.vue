<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-scrollbar class="interaction-main-head" view-style="overflow-x: hidden;">

        <!-- Sub-Head Player Report  -->
        <el-row :gutter="10" class="usermanagement-row">
          <div class="w-100 alignment-subhead-active align-items-center">
            <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15">
              <div class="grid-content bg-purple interaction-heading">
                <span class="player-subhead">Player Profile</span>
                <p>{{ playerName }}</p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="5">
              <div class="grid-content bg-purple-light players-breadcrumbs-main">
                <el-breadcrumb separator-class="el-icon-arrow-right ">
                  <el-breadcrumb-item :to="{ path: '#' }"
                    class="interaction-breadcrumbs">Management</el-breadcrumb-item>
                  <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Player
                    Profiles</el-breadcrumb-item>

                  <el-breadcrumb-item :to="{ path: '#' }" class="interaction-inner"> Player Report</el-breadcrumb-item>
                </el-breadcrumb>
              </div>
            </el-col>
          </div>


        </el-row>
        <!-- End Sub-Head Player Report  -->


        <!--  Player Report  Content -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent">
            <playerProfile :mostCommonTeetimes="mostCommonTeetimes" :commonTeeTimes="commonTeeTimes.teetimes" :commonyAxisTeetimes="commonyAxisTeetimes"/>
          </div>

        </el-col>
        <!-- End Player Report  Content -->

        <!--  Player Report  Content -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="tabcontent my-5">
            <playerDaysProfile :mostCommonDays="mostCommonDays" :commonDays="commonDays.teetimes" :commonyAxisDays="commonyAxisDays" />
          </div>

        </el-col>
        <!-- End Player Report  Content -->
      </el-scrollbar>
    </el-container>
    <!-- Page Header Start -->
    <!-- Page Header End -->
  </div>
</template>

<script>
import playerProfile from '../../components/player-profile/playerReportProfile.vue'
import playerDaysProfile from '../../components/player-profile/playerDaysProfile.vue'

import '../../assests/css/interactions.css'
import HeaderTee from '../../components/header/HeaderTee.vue'

import SideBar from '../../components/main-menu/SideBar.vue'
import { reactive } from 'vue'

export default {
  // auth: false,
  head: {
    title: 'Tagmarshal Player Report',
  },

  computed: {
    playerName() {
      const { name, surname } = this.$route.query;
      const firstName = name || '';
      const lastName = surname || '';
      return firstName || lastName ? `${firstName} ${lastName}`.trim() : 'Player';
    },
    playerId() {
      return this.$route.params.id;
    }
  },
  data() {
        return {
            mostCommonTeetimes: '',
            mostCommonDays: '',
            commonTeeTimes: {
                teetimes: []
            },
            commonDays: {
                teetimes: []
            },
            commonyAxisTeetimes: {},        
            commonyAxisDays: {},
            isShow: false,
        }
    },
  mounted() {
    this.getPlayerProfile()
  },
  methods: {
    //----------------GET PLAYER PROFILE----------------------
    async getPlayerProfile(){
        // alert(this.playerId)
      try{
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/playerreport/playerProfile/${this.$route.params.id}`)
        // console.log('response', response)
        this.mostCommonTeetimes = response.commonTeeTimes.mostCommon
        this.mostCommonDays = response.commonDays.mostCommon
        this.commonTeeTimes = response.commonTeeTimes
        this.commonyAxisTeetimes = response.commonTeeTimes; 
        this.commonyAxisDays = response.commonDays; 
        this.commonDays = response.commonDays
      } catch (error) {
        console.error('Error fetching player profile:', error)
      }
    },
  },
  components: {
    HeaderTee,
    playerProfile,
    SideBar,
    playerDaysProfile
  },
}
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
.player-subhead {
  color: var(--Tag-Light-Gray, #ADADAD);
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  -webkit-text-stroke-width: 1;
  -webkit-text-stroke-color: #000;
  font-family: "Barlow Condensed";
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 12px;
  /* 75% */
  text-transform: uppercase;
  padding-left: 10px;
}
.players-breadcrumbs-main{
  display: flex;
    justify-content: flex-end;
    align-items: center;
    padding-right: 13px !important
}

</style>