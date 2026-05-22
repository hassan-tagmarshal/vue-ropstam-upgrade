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
        <!-- Sub-Head Devices -->
        <el-row :gutter="10" class="interaction-row mt-4" v-if="activetab === 1" >
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p v-if="activetab === 1">Devices</p>
                  <p v-if="activetab === 2">Devices</p>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="10" :lg="5" :xl="4" class="no_padding">
                <div class="grid-content bg-purple-light interact-breadcrumbs-main">
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Hardware Manager </el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner" v-if="activetab === 1"> Devices</el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner" v-if="activetab === 2"> Device Management</el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input placeholder="Search Devices" class="interaction-search" v-model="searchOption" v-if="activetab === 1">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
                <!-- <el-input  placeholder="Device Management" class="interaction-search" v-model="searchOption"  v-if="activetab === 2">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input> -->
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="mt-4 mb-4" v-if="activetab === 2">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p v-if="activetab === 1">Devices</p>
                  <p v-if="activetab === 2">Devices</p>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="10" :lg="5" :xl="4" class="no_padding">
                <div class="grid-content bg-purple-light interact-breadcrumbs-main">
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Hardware Manager </el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner" v-if="activetab === 1"> Devices</el-breadcrumb-item>
                    <el-breadcrumb-item class="interaction-inner" v-if="activetab === 2"> Device Management</el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input placeholder="Search Devices" class="interaction-search" v-model="searchOption" v-if="activetab === 1">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
                <!-- <el-input  placeholder="Device Management" class="interaction-search" v-model="searchOption"  v-if="activetab === 2">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input> -->
              </div>
            </div>
          </el-col>
        </el-row>
     
        <!-- End Sub-Head Devices -->
        <!--  Devices Content -->
        <el-row :gutter="10" class="interaction-row">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple interaction-heading">
              <div class="d-flex interact-tab tabs">
                <el-button class="interaction-tab-btn" v-on:click="activetab = 1" v-bind:class="[activetab === 1 ? 'active-table' : '']">Devices</el-button>
                <el-button class="interaction-tab-btn" v-on:click="activetab = 2" v-bind:class="[activetab === 2 ? 'active-table' : '']">2Way Management</el-button>
                <el-button v-if="windtagTab" class="interaction-tab-btn" v-on:click="openWindtag()" v-bind:class="[activetab === 3 ? 'active-table' : '']">Windtag devices</el-button>
              </div>
            </div>
          </el-col>

        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div v-if="activetab === 1" class="tabcontent">
            <ReportTable :searchOption="searchOption" @showWindtagTab="showWindtagTab"/>
          </div>
          <div v-if="activetab === 2" class="device-tab">
            <DeviceManagement/>
          </div>
        </el-col>
        <!-- End Devices Content -->
      </el-main>
    </el-container>

  </div>
</template>

<script>

import HeaderTee from '../components/header/HeaderTee.vue'
import ReportTable from '../components/hardware-manager/DevicesTable.vue'
import DeviceManagement from '../components/hardware-manager/device-management/DeviceManagement.vue'

import SideBar from '../components/main-menu/SideBar.vue'



export default {
  // auth: false,
  head: {
    title: 'Devices',
  },
 
  computed: {

  },
  data() {
    return {
      
    searchOption: '',
    showCreditCard: true,
    activetab: 1,
    isShow: false,
    LocalData : true,
    windtagTab: false
    }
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

    openWindtag(){
      this.$router.push("/windtag-devices");
      this.activetab = 3;
    },

    toggle() {
      this.showCreditCard = !this.showCreditCard
    },

    showWindtagTab(){
      this.windtagTab = true;
    }

  },
  components: {
    HeaderTee,
    SideBar,
    ReportTable,
    DeviceManagement
  },
}
</script>
<style scoped>
.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}
.device-tab{
  width: 50%;
  border-radius: 10px;
  }



  @media screen and (max-width: 991px) and (min-width: 250px) {
  .device-tab{
    width: 100% !important;
  }
}
</style>
