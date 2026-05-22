<template>
  <div>
    <HeaderTee @sideBarToggle="(isShow = !isShow)" />

    <div class="vertical-navbar">
        <Transition duration="100" name="bounce">
            <SideBar class="main-display-item" v-if="isShow" />
        </Transition>
        <b-container class="bv-example-row" fluid>
          <iframe :src="url" frameborder="0" :height="height"></iframe>
        </b-container>
    </div>
  </div>
</template>

<script>
import { mapMutations, mapState } from 'vuex'
import HeaderTee from "../components/header/HeaderTee.vue";
import SideBar from "../components/main-menu/SideBar.vue";
export default {
  head: {
    title: "Tagmarshal",
  },
  data: () => ({
    isShow: false,
    LocalData : true,
  }),
  computed: {
    ...mapState('legacy', {
      url: state => state.currentUrl,
      height: state => state.height,
      currentUrl: state => state.currentUrl,
    })
  },
  methods: {
    ...mapMutations({
        setCurrentUrl: 'legacy/setCurrentUrl',
    }),
    getDimensions() {
      const height = window.innerHeight||document.documentElement.clientHeight||document.body.clientHeight
      this.$store.commit('legacy/resize', height)
    }
  },
  mounted() {
    if(this.currentUrl == null) {
      this.setCurrentUrl(this.$route.query.path);
    }
    console.log(this.$route.query.path);
    window.addEventListener('resize', this.getDimensions);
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
  unmounted() {
    window.removeEventListener('resize', this.getDimensions);
  },
  components: {
    HeaderTee,
    SideBar,
  },
}
</script>

<style scoped>
iframe {
  width: 100%;
  padding-top: 70px;
}
.container-fluid {
  padding: 0!important;
}
</style>