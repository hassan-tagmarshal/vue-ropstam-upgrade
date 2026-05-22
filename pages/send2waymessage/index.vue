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
          <el-row :gutter="10" class="interaction-row mt-4" v-if="activetab === 'individual'" >
            <!-- <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24"> -->
              <div class="w-100 alignment-subhead-active">
                <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                  <div class="grid-content bg-purple interaction-heading">
                    <p>SEND MESSAGE</p>
                  </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="10" :lg="4" :xl="3" class="no_padding">
                  <div class="grid-content bg-purple-light interact-breadcrumbs-main">
                    <el-breadcrumb separator-class="el-icon-arrow-right ">
                      <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Marshal</el-breadcrumb-item>
                      <el-breadcrumb-item class="interaction-inner">Send 2way Message</el-breadcrumb-item>
                    </el-breadcrumb>
                  </div>
                </el-col>
              </div>
            <!-- </el-col> -->
          </el-row>
  
          <el-row :gutter="10" class="mt-4 mb-4" v-if="activetab === 'broadcast'">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="w-100 alignment-subhead-active">
                <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                  <div class="grid-content bg-purple interaction-heading">
                    <p>SEND MESSAGE</p>
                  </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="10" :lg="4" :xl="3" class="no_padding">
                  <div class="grid-content bg-purple-light interact-breadcrumbs-main">
                    <el-breadcrumb separator-class="el-icon-arrow-right ">
                      <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Marshal </el-breadcrumb-item>
                      <el-breadcrumb-item class="interaction-inner">Send 2way Message</el-breadcrumb-item>
                    </el-breadcrumb>
                  </div>
                </el-col>
              </div>
            </el-col>
          </el-row>
       
          <!-- End Sub-Head Devices -->
          <!--  Devices Content -->
          <el-row :gutter="10" class="interaction-row">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple interaction-heading">
                <div class="d-flex interact-tab tabs">
                  <el-button class="interaction-tab-btn" v-on:click="activetab = 'individual'" v-bind:class="[activetab === 'individual' ? 'active-table' : '']">Individual</el-button>
                  <el-button class="interaction-tab-btn" v-on:click="activetab = 'broadcast'" v-bind:class="[activetab === 'broadcast' ? 'active-table' : '']">Broadcast</el-button>
                </div>
              </div>
            </el-col>
  
          </el-row>
          <el-row :gutter="10" class="interaction-row">
          <el-col :xs="24" :sm="24" :md="16" :lg="16" :xl="16">
            <div v-if="activetab === 'individual' || activetab === 'broadcast'" class="device-tab">
              <DevicesTable :activetab="activetab" @deviceSelected="deviceSelected"/>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="0" :lg="0" :xl="0" style="height:40px"></el-col>
          <el-col :xs="24" :sm="24" :md="7" :lg="7" :xl="7">
            <div v-if="activetab === 'individual' || activetab === 'broadcast'" class="messages-tab device-tab">
              <Messages :activetab="activetab" :selectedDevice="selectedDevice" @clearAll="clearAll" @RedirectToIndividual="activetab = 'individual'"/>
            </div>
          </el-col>
          </el-row>
          <!-- End Devices Content -->
        </el-main>
      </el-container>
  
    </div>
  </template>
  
  <script>
  
  import HeaderTee from '../../components/header/HeaderTee.vue'
  const DevicesTable = () => import('@/components/2way-messages/DevicesTable.vue');
  const Messages = () => import('@/components/2way-messages/messages.vue');
  import SideBar from '../../components/main-menu/SideBar.vue'
  
  
  export default {
    // auth: false,
    head: {
      title: 'Send 2way Message',
    },
   
    computed: {
  
    },
    data() {
      return {
      selectedDevice:null,
      searchOption: '',
      showCreditCard: true,
      activetab: 'individual',
      isShow: false,
      LocalData : true,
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
  
      toggle() {
        this.showCreditCard = !this.showCreditCard
      },
      deviceSelected(data){
        this.selectedDevice=data
      },
      clearAll(){

      }
  
    },
    components: {
      HeaderTee,
      SideBar,
      DevicesTable,
      Messages,
    },
  }
  </script>
  <style scoped>
  
.interaction-main{
    overflow-y: scroll;
    overflow-x: hidden;
  }
/* Width of the scrollbar */
::-webkit-scrollbar {
    width: 4px; /* Change this value as needed */
}

/* Track (background) of the scrollbar */
::-webkit-scrollbar-track {
    background: #222222;
}

/* Handle (thumb) of the scrollbar */
::-webkit-scrollbar-thumb {
    background: #6D6D6D;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
    background: #555;
}



  .no_padding {
    padding-right: 0 !important;
    padding-left: 0 !important;
  }
  .device-tab{
    width: 100%;
    border-radius: 10px;
    }
    @media screen and (max-width: 991px) and (min-width: 250px) {
    .device-tab{
      width: 100% !important;
    }
  }
  .interaction-tab-btn{
    padding-left: 26px !important;
    padding-right: 26px !important;
  }
  </style>
  