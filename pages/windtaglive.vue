<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head p-0">
          <WindTagDashboard />
      </el-main>
    </el-container>
  </div>
</template>

<script>
import HeaderTee from "../components/header/HeaderTee.vue";
import SideBar from "../components/main-menu/SideBar.vue";
import WindTagDashboard from "../components/windtag-live/WindTagDashboard.vue";

export default {
  head: {
    title: "WindTag Live",
  },
  components: {
    HeaderTee,
    SideBar,
    WindTagDashboard
  },
  data() {
    return {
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
