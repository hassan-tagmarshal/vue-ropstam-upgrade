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
        <!-- Sub-Head Interactions -->
        <el-row :gutter="10" class="interaction-row">
          <div class="w-100 alignment-subhead-active">
            <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15" class="padding__none">
              <div class="grid-content bg-purple interaction-heading">
                <p>Profile Settings</p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5" class="p-0">
              <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main">
                <el-breadcrumb separator-class="el-icon-arrow-right ">
                  <el-breadcrumb-item :to="{ path: '/profilesettings' }" class="interaction-breadcrumbs">Setting </el-breadcrumb-item>
                  <el-breadcrumb-item :to="{ path: '/profilesettings' }" class="interaction-breadcrumbs">Profile Settings </el-breadcrumb-item>
                  <el-breadcrumb-item class="interaction-inner" v-if="activetab === 1"> User Details</el-breadcrumb-item>
                  <el-breadcrumb-item class="interaction-inner" v-if="activetab === 2"> Notifications</el-breadcrumb-item>
                  <el-breadcrumb-item class="interaction-inner" v-if="activetab === 3"> Reporting</el-breadcrumb-item>
                </el-breadcrumb>
              </div>
            </el-col>
          </div>
        </el-row>
        <!-- End Sub-Head Interactions -->
        <!--  Interactions Content -->
        <el-row :gutter="10" class="interaction-row">
          <el-col :xs="14" :sm="14" :md="14" :lg="16" :xl="16" class="padding__none">
            <div class="grid-content bg-purple interaction-heading">
              <div class="d-flex profile-tab tabs">
                <span class="profile-tab-btn" v-on:click="activetab = 1" v-bind:class="[activetab === 1 ? 'active-table-profile' : '']">User Details</span>
                <span class="border-right"></span>
                <span class="profile-tab-btn" v-on:click="activetab = 2" v-bind:class="[activetab === 2 ? 'active-table-profile' : '']">Notifications</span>
                <span class="border-right"></span>
                <span class="profile-tab-btn" v-on:click="activetab = 3" v-bind:class="[activetab === 3 ? 'active-table-profile' : '']">Reporting</span>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div v-show="activetab === 1" class="tabcontent-profiile">
            <ProfileSettingsUserDetails />
          </div>
          <div v-if="activetab === 2" class="tabcontent-profiile">
            <Notifications />
          </div>
          <div v-show="activetab === 3" class="tabcontent-profiile">
            <Report />
          </div>
        </el-col>
        <!-- End Interactions Content -->
      </el-main>
    </el-container>
    <!-- Page Header Start -->
    <!-- Page Header End -->
  </div>
</template>

<script>
import '../../assests/css/interactions.css'
import '../../assests/css/profilesettings.css'
import ProfileSettingsUserDetails from '@/components/profile-settings/user-detalis/UserDetalis.vue'
import Notifications from '@/components/profile-settings/notifications/notifications.vue'
import Report from '@/components/profile-settings/report/report.vue'
import SideBar from '@/components/main-menu/SideBar.vue'

export default {
  // auth: false,
  mounted() {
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
  computed: {},
  data() {
    return {
      activetab: 1,
      isShow: false,
      LocalData : true,
    }
  },
  methods: {},
  components: {
    ProfileSettingsUserDetails,
    Notifications,
    Report,
    SideBar,
  },
}
</script>
<style scoped>
.interact-tab {
  min-width: 322px;
}
.interaction-main-head {
  padding: 110px 25px 30px 25px;
}
.el-button {
  padding: 4px 16px !important;
}

.active-table-profile {
  font-weight: 600 !important;
  background: #6D6D6D;
}
.border-right {
  border-right: 0.5px solid #4a4a4a;
}
.delete-history-dialog .el-dialog__body {
  padding: 25px 0px !important;
}
.interaction-row {
  align-items: flex-start !important;
}

.tabcontent {
  border-radius: 10px;
}
/* .padding__none {
  padding: 0px !important;
} */
:deep(.el-table th.el-table__cell.is-leaf:last-child .cell) {
  border-left: 0.5px solid #4a4a4a !important;
  text-align: center!important;
}
.interact-breadcrumbs-main {
  justify-content: end;
}
.alignment-subhead-active{
  align-items: center !important;
}
@media screen and (max-width: 991px) and (min-width: 350px){
.alignment-subhead-active {
padding-left: 5px !important;
    flex-direction: column !important;
}
.interaction-row{
  padding-left: 5px !important;
}
}
</style>
