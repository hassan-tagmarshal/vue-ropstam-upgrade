<template>
  <div class="trackmap-main">
    <div class="trackmap-errors" v-if="errors">
      <h1>{{ errors }}</h1>
    </div>
    <el-main class="main-menu-head d-flex" v-else>
      <div class="main-menu-content">
        <Map :roundId="roundId" :trackMapDataPrimary="trackMapDataPrimary" :trackMapDataSecondary="trackMapDataSecondary" :trackMapDataTertiary="trackMapDataTertiary" :boundsMapsAndFlagsData="boundsMapsAndFlagsData"  v-if="!isLoading"/>
      </div>
      <div id="content" class="sidebar-drag-main-menu">
        <Transition name="slide-fade">
          <Sidebar :roundId="roundId"  v-if="!isLoading"/>
        </Transition>
      </div>
    </el-main>
  </div>
</template>

<script>
import Map from "@/components/shared-trackmap/widgets/SharedTrackMap.vue";
import Sidebar from "@/components/shared-trackmap/widgets/sidebar.vue";
import { mapActions } from "vuex";

export default {
  name: "TagmarshalSharedTrackMap",
  auth: false,
  components: {
    Map,
   Sidebar,
  },
  data() {
    return {
      token: null,
      roundId: null,
      host: null,
      trackMapDataPrimary: null,
      trackMapDataSecondary: null,
      trackMapDataTertiary: null,
      boundsMapsAndFlagsData: null,
      isLoading: true,
      errors: null,
    };
  },
  async mounted() {
    this.isLoading = true;
    this.token = this.$route.query.token;
    const tokenResponseData = await this.decodeToken(this.token);
    if (!tokenResponseData) {
      return;
    }
    this.roundId = tokenResponseData.data.roundId;
    this.host = tokenResponseData.data.serverUrl;
    this.$store.dispatch('shareRound/setHost', this.host);
    this.$store.dispatch('shareRound/setToken', this.token);
    const trackMapData = await this.fetchSharedTrackMapData(`${this.host}/shared/trackMap/${this.roundId}`, this.token);
    if (!trackMapData) {
      return;
    }
    if (trackMapData[1]) {
      this.trackMapDataPrimary = trackMapData[1];
    }
    if (trackMapData[2]) {
      this.trackMapDataSecondary = trackMapData[2];
    }
    if (trackMapData[3]) {
      this.trackMapDataTertiary = trackMapData[3];
    }

    const boundsMapsAndFlagsData = await this.getBoundsMapAndFlags(`${this.host}/shared/boundsMapAndFlags`, this.token);
    if (!boundsMapsAndFlagsData) {
      return;
    }
    this.boundsMapsAndFlagsData = boundsMapsAndFlagsData;

    this.sleep(3000).then(() => {
      this.isLoading = false;
    }); //todo remove dummy code
    //this.isLoading = false;
  },
  methods: {
    sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    },
    async decodeToken(token) {
      try {
        const response = await this.$axios.post('/token/decode', { token }); // decode-token
        return response.data;
      } catch (error) {
        this.errors = "Failed to validate token. " . error.status;
        return null;
      }
    },
    async fetchSharedTrackMapData(url, token) {
      try {
        this.$auth.$storage.setLocalStorage('userToken', token);
        const response = await this.$axios.get(url);
        return response.data;
      } catch (error) {
        this.errors = "Failed to get track map data";
        return null;
      }
    },
    async getBoundsMapAndFlags(url, token) {
      try {
        this.$auth.$storage.setLocalStorage('userToken', token);
        const response = await this.$axios.get(url);
        return response.data;
      } catch (error) {
        this.errors = "Failed to get bounds and flags";
        return null;
      }
    }
  },
}
</script>

<style scoped>

</style>
