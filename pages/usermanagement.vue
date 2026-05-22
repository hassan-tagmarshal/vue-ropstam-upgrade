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
                <p> USER MANAGEMENT </p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5">
              <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main">
                <el-breadcrumb separator-class="el-icon-arrow-right ">
                  <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Administrator </el-breadcrumb-item>
                  <el-breadcrumb-item :to="{ path: '/usermanagement' }" class="interaction-inner"> User Management</el-breadcrumb-item>
                </el-breadcrumb>
              </div>
            </el-col>
          </div>

          <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="4">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix input-search-usermanagement">
                <el-input @input="performSearch" placeholder="Search Users" style="color: #919191" class="interaction-search" v-model="searchOption">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="3">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-button @click="openDialogue" class="user-add">
                  <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
                  Add User
                </el-button>
                <AddUser :dialogVisible="dialogVisible" @close-dialogue="closeDialogue" @userAdded="updateUserList" />
              </div>
            </div>
          </el-col>
        </el-row>
        <!-- End Sub-Head Interactions -->
        <!--  Interactions Content -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div>
           <!-- {{ newAddUser }} -->
            <UserTable :searchOption="searchOption" :newAddUser="newAddUser" />
          </div>
        </el-col>
        <!-- End Interactions Content -->
      </el-main>
    </el-container>
    <!-- Page Header End -->
  </div>
</template>

<script>
import '../assests/css/usermanagement.css'
import HeaderTee from '../components/header/HeaderTee.vue'
import UserTable from '../components/user-management/UserTable.vue'
import SideBar from '../components/main-menu/SideBar.vue'
import { debounce } from 'lodash'
import { reactive } from 'vue'
import AddUser from '../components/user-management/AddUser.vue'

export default {
  head: {
    title: 'Tagmarshal User-Management',
  },
  components: {
    HeaderTee,
    UserTable,
    SideBar,
    AddUser,
  },
  data: () => ({
    searchOption: '',
    showCreditCard: true,
    activetab: 1,
    isShow: false,
    dialogVisible: false,
    isSmallScreen: false,
    isSidebarOpen: false,
    allUsers: '',
    newAddUser: '',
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
    // filteredUsers() {
    //   if (!this.searchOption) {
    //     return this.allUsers
    //   } else {
    //     return this.allUsers.filter((userData) => userData.name.toLowerCase().includes(this.searchOption.toLowerCase()))
    //   }
    // },
    isMainMenuHidde() {
      return this.isSidebarOpen && this.isSmallScreen && this.isShow ? true : false
    },
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.checkScreenWidth)
  },
  methods: {
    updateUserList(newUser) {
      this.newAddUser = newUser
      console.log('updateUserList',newUser)
    },
    //---------------SEARCH USERS------------------
    performSearch() {
      // this.$emit('search-option-changed', this.searchOption)
      // this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
      this.getAllUsers(this.searchOption)
    }, 1500),
    //---------------GET ALL USERS------------------
    async getAllUsers(searchText) {
      let payLoad = {
        search: searchText,
      }
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getAllUsers`, payLoad)
        this.allUsers = res
      } catch (err) {}
    },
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
<style scoped>
.hidden-on-small-screen {
  display: none !important;
}
</style>
