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
        <el-row :gutter="10" class="interaction-row mt-4">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p>WIndtag</p>
                </div>
              </el-col>
              <el-col
                :xs="24"
                :sm="24"
                :md="10"
                :lg="5"
                :xl="4"
                class="no_padding"
              >
                <div
                  class="grid-content bg-purple-light interact-breadcrumbs-main"
                >
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item
                      :to="{ path: '/' }"
                      class="interaction-breadcrumbs"
                    >
                      WindTag
                    </el-breadcrumb-item>
                    <el-breadcrumb-item
                      class="interaction-inner"
                      v-if="activetab === 1"
                    >
                      Device Management
                    </el-breadcrumb-item>
                    <el-breadcrumb-item
                      class="interaction-inner"
                      v-if="activetab === 2"
                    >
                      Holes Management</el-breadcrumb-item
                    >
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input
                  placeholder="Search columns: Tag number, Class ..."
                  class="interaction-search"
                  v-model="searchOption"
                  v-if="activetab === 1"
                >
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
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
                <el-button
                  class="interaction-tab-btn"
                  v-on:click="activetab = 1"
                  v-bind:class="[activetab === 1 ? 'active-table' : '']"
                  >Devices</el-button
                >
                <el-button
                  class="interaction-tab-btn"
                  v-on:click="activetab = 2"
                  v-bind:class="[activetab === 2 ? 'active-table' : '']"
                  >Holes</el-button
                >
              </div>
            </div>
          </el-col>
        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div v-if="activetab === 1" class="tabcontent">
            <DevicesTable :searchOption="searchOption" />
          </div>
          <div v-if="activetab === 2" class="tabcontent">
            <HolesTable />
          </div>
        </el-col>
        <!-- End Devices Content -->
      </el-main>
    </el-container>
  </div>
</template>

<script>
import HeaderTee from "../components/header/HeaderTee.vue";
import SideBar from "../components/main-menu/SideBar.vue";
import DevicesTable from "../components/windtag/DevicesTable.vue";
import HolesTable from "../components/windtag/HolesTable.vue";

export default {
  head: {
    title: "Windtag",
  },

  components: {
    HeaderTee,
    SideBar,
    DevicesTable,
    HolesTable,
  },

  data() {
    return {
      searchOption: "",
      activetab: 1,
      isShow: false,
      LocalData: true,
    };
  },

  mounted() {
    const vm = this;
    window.onload = function () {
      if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
      }
    };
    if (this.LocalData == false) {
      this.$store.commit("mapDashboard/commitAllowLocalSidebarData", false);
    }
  },
};
</script>
<style scoped>
.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}
.device-tab {
  width: 50%;
  border-radius: 10px;
}

@media screen and (max-width: 991px) and (min-width: 250px) {
  .device-tab {
    width: 100% !important;
  }
}
</style>
