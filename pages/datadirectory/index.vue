<template>
    <div class="usermanagement-main">
      <el-container class="container-main-interactions">
        <el-header>
          <HeaderTee @sideBarToggle="isShow = !isShow" />
        </el-header>
        <Transition duration="100" name="bounce">
          <SideBar @sidebarCollapsed="sidebarCollapsedHandler" @notSidebarCollapsed="sidebarNotCollapsedHandler" v-if="isShow" />
        </Transition>
        <el-main class="interaction-main-head" :class="{ 'hidden-on-small-screen': isMainMenuHidde }">
          <!-- Sub-Head Interactions -->
          <el-row :gutter="10" class="usermanagement-row">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15">
                <div class="grid-content bg-purple interaction-heading">
                  <p> Data directory </p>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="5">
                <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main">
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Administrator  </el-breadcrumb-item>
                    <el-breadcrumb-item :to="{ path: '#' }" class="interaction-inner"> Data Directory</el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>      
          </el-row>
          <!-- End Sub-Head Interactions --> 
          <!--  Interactions Content -->
         <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div>
              <dataDirectoryTable/>
            </div>
          </el-col>
          <!-- End Interactions Content -->
        </el-main>
      </el-container>
      <!-- Page Header End -->
    </div>
  </template>
  
  <script>
  import '../../assests/css/usermanagement.css'
  import '../../assests/css/caddie.css'

  import HeaderTee from '../../components/header/HeaderTee.vue'
  import dataDirectoryTable from '../../components/data-directory/dataDirectoryTable.vue'
  import SideBar from '../../components/main-menu/SideBar.vue'
  import { debounce } from 'lodash';
  import { reactive } from 'vue'
  
  export default {
    head: {
      title: 'Tagmarshal Data Directory',
    },
    components: {
      HeaderTee,
      dataDirectoryTable,
      SideBar,
    },
    data: () => ({
      newCaddie: {},
      searchOption: '',
      showCreditCard: true,
      activetab: 1,
      isShow: false,
      dialogVisible: false,
      isSmallScreen: false,
      isSidebarOpen: false,
      LocalData : true,
    }),
    created() {
      // this.getAllUsers('')
    },
    mounted() {
      this.checkScreenWidth()
      window.addEventListener('resize', this.checkScreenWidth)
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
    computed: {
      isMainMenuHidde() {
        return this.isSidebarOpen && this.isSmallScreen && this.isShow ? true : false
      },
    },
    beforeUnmount() {
      window.removeEventListener('resize', this.checkScreenWidth)
    },
    methods: {
      //---------------Add new caddie to the caddieData array-------------
      handleCaddieAdded(newCaddie) {

        const mappedCaddie = {
          firstname: newCaddie.name,
          lastname: newCaddie.surname,
          email: newCaddie.email,
        }
        this.newCaddie = mappedCaddie
      },
      //---------------SEARCH USERS------------------
      // performSearch() {
      //   this.debouncedSearch();
      // },
      // debouncedSearch: debounce(function() {
      //   this.getAllUsers(this.searchOption);
      // }, 1500),

      checkScreenWidth() {
        this.isSmallScreen = window.innerWidth <= 767
      },
      sidebarCollapsedHandler(toggle) {
        this.isSidebarOpen = !toggle
      },
  
      sidebarNotCollapsedHandler(toggle) {
        this.isSidebarOpen = !toggle
      },
      openDialogue() {
        this.dialogVisible = true
      },
      closeDialogue() {
        this.dialogVisible = false
      },
    },
  }
  </script>

  <!-- Import the scoped CSS file with the module attribute -->
<style module src="../../assests/css/caddie.css"></style>
  <style scoped>
  .hidden-on-small-screen {
    display: none !important;
  }
 ::v-deep  .input-search-usermanagement input.el-input__inner{
    background: #222222 !important;
}
.input-search-usermanagement .el-input{
  top: -2px !important;
}
  </style>
  