<template>
  <div class="sidebar-module-main">
    <!-- SideBar Draggable Start -->
    <div class="sidebar-side">
      <div class="sidebar-main-round">
        <!-- View Round Widget - Allows toggling of round details display -->
        <ViewRoundWidget @dragToggle="isShow = !isShow" :headerResponseData="headerResponse"
          :allowLoader="isLoading" :player-data="playerData" @close="close()" />
      </div>

      <!-- Main content area that is displayed when the sidebar is expanded -->
      <main class="flexbox flex-fixed" v-if="isShow" style="height: 100%; overflow: auto">
        <!-- Vue Slick Carousel used to display different widgets in a carousel format -->
        <VueSlickCarousel v-if="arr.length" v-bind="settings" :style="{ height: '100% !important;' }" :arrows="false"
          :dots="true" :options="slickOptions" :vertical="true">
          <!-- Iterate over the widgets array (arr) and conditionally render each widget -->
          <template v-for="(item, index) in arr">

            <!-- Render Round Information widget if player data and roundId are available -->
            <template v-if="playerData.roundId != undefined && item.visible == true">
              <div v-if="item.name === 'Round Information'" :key="index"
                class="sidebar-main-round-transparent card-drag">
                <div class="widget-overlay" v-if="isLoading">
                  <div class="center-overlay">
                    <!-- Display a loading spinner while data is loading -->
                    <WhiteLoaderIcon />
                  </div>
                </div>
                <!-- Round Information Widget -->
                <RoundInformationWidget :roundInfoData="roundInfo" :player-data="playerData" />
              </div>
            </template>

            <!-- Hole Times Widget -->
            <template v-if="item.visible == true && playerData.roundId != undefined && item.name === 'Hole Times'">
              <div class="card-3 card-drag" :key="index">
                <BarChart :holeTimesData="holeTimesData" :player-data="playerData" />
              </div>
            </template>

            <!-- Player Assistance Widget -->
            <template
              v-if="item.visible == true && playerData.roundId != undefined && item.name === 'Player Assistance'">
              <div class="card-4 card-drag" :key="index">
                <PlayerAssistanceWidget :marshalNoteTemplatesData="marshalNoteTemplates"
                  :marshalNotesByRoundIdData="marshalNotesByRoundId" :player-data="playerData" />
              </div>
            </template>

            <!-- 2-Way Messaging Widget -->
            <template v-if="item.visible == true && item.name === '2Way Messaging' && playerData.isApp">
              <div class="card-12 card-drag" :key="index">
                <Send2WayWidget :selectedDevice="playerData" />
              </div>
            </template>

            <!-- Round Control Widget - Displayed based on the roundId -->
            <template v-if="item.visible == true && item.name === 'Round Control'">
              <div class="card-7 card-drag" :key="index">
                <ControlRoundWidget v-if="playerData.roundId" :player-data="playerData" :roundInfoData="roundInfo" />
                <RoundControlWidget v-if="!playerData.roundId" @update-loading="isLoading = $event" @reopen-round="reopenRound" :player-data="playerData" :roundControlSetupData="roundControlSetupData" :hasRecentlyClosedRound="hasRecentlyClosedRound" :closedRoundId="closedRoundId" />
              </div>
            </template>

            <!-- Device Information Widget -->
            <template v-if="item.visible == true">
              <div v-if="item.name === 'Device Information'" class="card-10 card-drag" :key="index">
                <DeviceInformation :deviceData="deviceInfo" :player-data="playerData" />
              </div>
            </template>

            <!-- Player and Teetimes Widgets (Provider Status = true) -->
            <template v-if="providerStatus === true">

              <!-- <template v-if="item.visible && playerData.roundId">
                <div v-show="item.name === 'Players and Teetimes'" class="card-5 card-drag" :key="index"
                  v-if="(getWidgetCheck === 'auto-assigned' || getWidgetCheck === 'manual-assigned') && !showPlayerTeetime">
                  <PlayerTimesWidget :playersAndTeetimesData="playersAndTeetimes" :player-data="playerData" />
                </div>
              </template> -->

              <!-- <template v-if="playerData.roundId && item.visible">
                <div v-show="item.name === 'Players and Teetimes'" class="card-9 card-drag" :key="index"
                  v-if="getWidgetCheck === 'not-assigned'">
                  <PlayerTimesManualWidget :player-data="playerData" :startTime="roundInfo.startTime" />
                </div>
              </template> -->

              <!-- <template v-if="item.visible">
                <div v-show="item.name === 'Players and Teetimes'" class="card-11 card-drag" :key="index"
                  v-if="getWidgetCheck === 'edit'">
                  <PlayerTimesManualWidget :player-data="playerData" />
                </div>
              </template> -->

              <template v-if="shouldShowPlayerTimesWidget(item)">
                <div v-show="item.name === 'Players and Teetimes'" class="card-5 card-drag" :key="index">
                  <PlayerTimesWidget :playersAndTeetimesData="playersAndTeetimes" @hidePlayerSelect="setPlayerSelect"
                    :player-data="playerData" />
                </div>
              </template>

              <template v-if="shouldShowPlayerTeetimeSelect(item)">
                <div v-show="item.name === 'Players and Teetimes'" class="card-9 card-drag" :key="index">
                  <PlayerTimesManualWidget :player-data="playerData" :startTime="roundInfo.startTime" />
                </div>
              </template>

              <template v-if="shouldShowPlayerTimesManualWidget(item)">
                <div v-show="item.name === 'Players and Teetimes'" class="card-11 card-drag" :key="index">
                  <PlayerTimesManualWidget :player-data="playerData" />
                </div>
              </template>
            </template>

            <!-- Player and Teetimes Widgets (Provider Status = false) -->
            <template v-else>
              <template v-if="shouldShowPlayerTimesWidget(item)">
                <div v-show="item.name === 'Players and Teetimes'" class="card-5 card-drag" :key="index">
                  <PlayerTimesWidget :playersAndTeetimesData="playersAndTeetimes" @hidePlayerSelect="setPlayerSelect"
                    :player-data="playerData" />
                </div>
              </template>

              <template v-if="shouldShowPlayerTeetimeSelect(item)">
                <div v-show="item.name === 'Players and Teetimes'" class="card-9 card-drag" :key="index">
                  <PlayerTeetimeSelect @hidePlayerSelect="setPlayerSelect" :playerData="playerData" />
                </div>
              </template>

              <template v-if="shouldShowPlayerTimesManualWidget(item)">
                <div v-show="item.name === 'Players and Teetimes'" class="card-11 card-drag" :key="index">
                  <PlayerTeetimeSelect @hidePlayerSelect="setPlayerSelect" :playerData="playerData" />
                </div>
              </template>

            </template>

          </template>
        </VueSlickCarousel>
      </main>

      <!-- Sidebar when collapsed -->
      <main class="flexbox-drag" v-else>
        <SideBarDraggable @toggleSidebar="toggleSidebar" />
      </main>
    </div>
    <!-- SideBar Draggable Ends -->

  </div>
</template>

<script>
//Importing widgets and depending packages
import "../../../assests/css/sidebar-module.css";
import ViewRoundWidget from "../SidebarWidgets/ViewRoundWidget.vue";
import RoundInformationWidget from "../SidebarWidgets/RoundInformationWidget.vue";
import SideBarDraggable from "./SideBarDraggable.vue";
import PlayerTeetimeSelect from "../SidebarWidgets/PlayerTeetimeSelect.vue";
import BarChart from "../../charts/bar-chart.vue";
import PlayerTimesWidget from "../SidebarWidgets/PlayerTimesWidget.vue";
import PlayerAssistanceWidget from "../SidebarWidgets/PlayerAssistanceWidget.vue";
import PremiumRoundWidget from "../SidebarWidgets/PremiumRoundWidget.vue";
import PremiumHoleTimes from "../SidebarWidgets/PremiumHoleTimes.vue";
import RoundControlWidget from "../SidebarWidgets/RoundControlWidget.vue";
import DeviceInformation from "../SidebarWidgets/DeviceInfromationWidget.vue";
import ControlRoundWidget from "../SidebarWidgets/ControlRoundWidget.vue";
import PlayerTimesManualWidget from "../SidebarWidgets/PlayerTimesManualWidget.vue";
import { mapActions, mapGetters, mapMutations } from "vuex";
import VueSlickCarousel from "vue-slick-carousel";
import "vue-slick-carousel/dist/vue-slick-carousel.css";
import "vue-slick-carousel/dist/vue-slick-carousel-theme.css";
import WhiteLoaderIcon from "~/components/svgs/WhiteLoaderIcon";
import { ref, reactive, nextTick } from "vue";
import Send2WayWidget from "../SidebarWidgets/Send2wayMessagingWidget.vue";
import LoaderIcon from "~/components/svgs/LoaderIcon";

export default {
  props: {
    playerData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    playerData: {
      // Watches for playerData changes and updates the widgets accordingly
      async handler(newValue, oldValue) {
        this.isLoading = true;
        this.ViewRoundWidgetLoading = !this.ViewRoundWidgetLoading;
        this.getRoundId = newValue.roundId;
        this.getDeviceId = newValue.deviceId;
        await this.$store.dispatch("tagSideBar/setWidgetOrders");
        if (this.getRoundId != undefined) {
          await this.getHoleTimes();
          await this.teetimesByRoundID();
          await this.tagSideBarHeader();
          await this.getRoundInformationDate();
          await this.setMarshalNoteTemplates();
          await this.setMarshalNotesByRoundId();
        }
        await this.getDeviceInfo();
        await this.sortWidgets();
        await this.checkWidgetData();
        await this.checkRoundControl();
        await this.setDeviceId(newValue);
        this.isLoading = false;
      },
    },
    getWidgetOrder: {
      // Handler for when the getWidgetOrder computed property changes.
      handler(newValue, oldValue) {
        this.sortWidgets();
      },
    },
    getWidgetCheck: {
      // Watches for getWidgetCheck changes and if the new value is "auto-assigned"
      async handler(newValue, oldValue) {
        if (newValue == "auto-assigned" || newValue == "manual-assigned") {
          await this.teetimesByRoundID();
        }
      },
    },
  },

  async mounted() {
    // Called when the component is mounted. Sets the device ID, sorts the widgets, gets the device
    this.isLoading = true;
    await this.setDeviceId(this.playerData);
    await this.sortWidgets();
    await this.getDeviceInfo();
    if (this.getRoundId != undefined) {
      await this.$store.dispatch("tagSideBar/teetimesByCurrentDate");
    }
    await this.$store.dispatch("teetimes/checkIfCourseUsingProvider");
    await this.$store.dispatch("tagSideBar/setWidgetOrders");
    await this.checkWidgetData();
    await this.$store.dispatch("teetimes/getTeetimeSetup");
    this.isLoading = false;
    // this.checkTeetimeSetup();
    this.teetimesByRoundID()
  },
  computed: {
    ...mapGetters(
      "tagSideBar",
      ["getWidgetCheck", "getIsInactiveRound"],
      "teetimes/getTeetimeSetup"
    ),
    getWidgetOrder() {
      return this.$store.getters["tagSideBar/getWidgetOrder"];
    },
    getIfCourseUsingProvider() {
      return this.$store.getters["teetimes/getIfCourseUsingProvider"];
    },
    getTeetimesByCurrentDate() {
      return this.$store.getters["tagSideBar/getTeetimesByCurrentDate"];
    },

    providerStatus() {
      return this.$store.getters["teetimes/getIfCourseUsingProvider"].status;
    },

    getTeetimesByCurrentDateStatus() {
      return this.$store.getters["tagSideBar/getTeetimesByCurrentDateStatus"];
    },
    teetimesByRoundIDStatus() {
      return this.teetimesByRoundIDStatus; // Ensure teetimesByRoundIDStatus is set properly from the response
    },
    getTeetimesByRoundID() {
      return this.$store.getters["tagSideBar/getTeetimesByRoundID"];
    },
    getRoundControlCheck() {
      return this.$store.getters["tagSideBar/getRoundControlCheck"];
    },
    getTeetimeSetupData() {
      return this.$store.getters["teetimes/getTeetimeSetup"];
    },
    isAppEnabled() {
      return this.headerResponse?.tags?.[0]?.isApp || false;
    },
  },
  data() {
    // const buildSlideMarkup = (count) => {
    //   let slideMarkup = "";
    //   for (var i = 1; i <= count; i++) {
    //     slideMarkup +=
    //       '<slide><img src="https://picsum.photos/300/100/" style="width: auto; max-width: 100%;"></slide>';
    //   }
    //   return slideMarkup;
    // };
    return {
      showPlayerTeetime: false,
      getDeviceId: "",
      getRoundId: "",
      playersAndTeetimes: "",
      headerResponse: "",
      isLoading: "",
      roundInfo: "",
      teetimesByRoundIDStatus: null, // To store the status code of TeetimesByRoundID
      // getTeetimesByCurrentDateStatus: null, // To store the status code of TeetimesByCurrentDate
      // playersAndTeetimes: null,
      ViewRoundWidgetLoading: false,
      holeTimesData: "",
      marshalNotesByRoundId: "",
      marshalNoteTemplates: "",
      roundControlSetupData: "",
      roundControlDeviceId: "",
      watchDeviceInfo: true,
      deviceInfo: "",
      hasRecentlyClosedRound: false,
      closedRoundId: null,
      arr: "",
      staticWidgetOrder: reactive({
        RoundInformation: 1,
        HoleTimes: 2,
        PlayerAssistance: 3,
        PlayerAndTeetimes: 4,
        RoundControl: 5,
        DeviceInformation: 6,
      }),
      roundControl: ref([]),
      isData: "",
      isProvider: "",
      isShow: true,
      widgetOrder: "",
      slickOptions: {
        // other options
        multiple: true,
        vertical: true,
        dots: true,
        verticalSwiping: false,
        swipeToSlide: false,
      },
      settings: {
        dots: true,
        adaptiveHeight: true,
        arrows: false,
        touchMove: true,

        infinite: false,
        speed: 500,
        slidesToShow: 18,
        slidesToScroll: 18,
        initialSlide: 1,
        swipe: false,
        vertical: true,
        dotsClass: "slick-dots custom-dot-class",
        verticalSwiping: true,
        swipeToSlide: false,
      },
    };
  },
  beforeDestroy() {
    this.showPlayerTeetime = false;
  },
  methods: {
    ...mapMutations("tagSideBar", [
      "setRoundControlCheck",
      "setWidgetCheck",
      "setWidgetOrder",
      "setStatusEditBtn",
    ]),
    ...mapActions("tagSideBar", ["index", "setRoundInformation"]),
    async toggleSidebar() {
      this.isShow = !this.isShow;
      this.isLoading = true;
      await this.getHoleTimes();
      await this.teetimesByRoundID();
      await this.tagSideBarHeader();
      await this.getRoundInformationDate();
      await this.setMarshalNoteTemplates();
      await this.setMarshalNotesByRoundId();
      this.isLoading = false;
    },
    close(){
      this.$emit('close');
    },
    setPlayerSelect() {
      this.showPlayerTeetime = false;
      this.setStatusEditBtn(true);
      this.getTeetimesByCurrentDateStatus
      this.teetimesByRoundIDStatus
      // alert("hello")
    },
    checkTeetimeSetup() {
      if (
        this.getTeetimeSetupData &&
        this.getTeetimeSetupData.provider == null &&
        this.getWidgetCheck == "not-assigned"
      ) {
        this.showPlayerTeetime = true;
      }
      let data = this.$store.getters["tagSideBar/getTeetimesByCurrentDate"];
      data.forEach((item) => {
        if (
          item.tags[0].tag == this.headerResponse.tags[0].tag &&
          item.players.length > 0
        ) {
          this.setPlayerSelect();
        }
      });
    },
    roundStartEvent() {
      this.$emit("roundStarted");
    },
    //-------------------SET DEVICE ID-----------------
    async setDeviceId(data) {
      if (data) {
        this.roundControlDeviceId = data.deviceId;
        await this.getRoundControlSetup();
      }
    },

    async reopenRound(payload) {
      this.isLoading = true;
      try {
        const baseUrl = this.$auth.$storage.getLocalStorage("baseUrl");
        const deviceId = payload?.deviceId;
        const roundId = payload?.roundId;

        if (!deviceId || !roundId) {
          console.error("Error reopening round: missing deviceId/roundId", payload);
          return;
        }

        const encodedDeviceId = encodeURIComponent(deviceId);
        const encodedRoundId = encodeURIComponent(roundId);

        let res;
        try {
          res = await this.$axios.$post(
            `${baseUrl}/device/rounds/${encodedDeviceId}/${encodedRoundId}`,
            {}
          );
        } catch (innerErr) {
          res = await this.$axios.$post(
            `${baseUrl}/dashboard/device/rounds/${encodedDeviceId}/${encodedRoundId}`,
            {}
          );
        }

        const message = res?.message;
        if (message) {
          this.$message({
            message,
            type: message.toLowerCase().includes("could not") ? "warning" : "success",
          });
        } else {
          this.$message({ message: "Round reopened", type: "success" });
        }

        if (!message || !message.toLowerCase().includes("could not")) {
          this.$emit("roundStarted");
        }
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Failed to reopen round";
        this.$message({ message, type: "error" });
        console.error("Error reopening round:", err);
      } finally {
        this.isLoading = false;
      }
    },
    //-------------------Players And Teetimes Widget Check-----------------------
    async checkWidgetData() {
      this.isData = this.playersAndTeetimes;
      this.isProvider = await this.getIfCourseUsingProvider;
      
      if (this.isData) {
        if (this.isData.autoAssigned == false) {
          if (this.isData.players && this.isData.players.length > 0) {
            this.setWidgetCheck("manual-assigned");
          } else if (!this.isData.players || this.isData.players.length === 0) {
            this.setWidgetCheck("not-assigned");
          }
        } else if (this.isData.autoAssigned == true) {
          if (this.isData.players && this.isData.players.length > 0) {
            this.setWidgetCheck("auto-assigned");
          } else if (!this.isData.players || this.isData.players.length === 0) {
            this.setWidgetCheck("not-assigned");
          }
        } else if (this.isData.players == null || (Array.isArray(this.isData.players) && this.isData.players.length === 0)) {
          this.setWidgetCheck("not-assigned");
        }
      } else {
        const currentWidgetCheck = this.$store.getters["tagSideBar/getWidgetCheck"];
        if (!currentWidgetCheck || currentWidgetCheck === "not-assigned") {
          this.setWidgetCheck("not-assigned");
        }
      }
    },
    //-----------------CHECK ROUND CONTROL-----------------
    async checkRoundControl() {
      const payload = {
        url: "/dashboard/getActiveRounds",
      };
      let response = await this.index(payload);
      response = response.data;
      if (response) {
        response.filter((item) => {
          if ((item.roundId = this.getRoundId)) {
            this.setRoundControlCheck(true);
          } else if (item.roundId != this.getRoundId) {
            this.setRoundControlCheck(false);
          }
        });
      }
    },
    //-------------CHECK ROUND CONTROL CARD----------------
    checkRoundControlCard() {
      if (this.roundControl == true) {
        return true;
      } else if (this.roundControl == false) {
        return false;
      }
    },
    //------------VISIBILITY-------------------------
    checkVisibility(i) {
      let check;
      check = this.getWidgetOrder.filter(function (item) {
        if (item.name == i) {
          return item.visible;
        }
      });
      return check[0] ? check[0].visible : true;
    },
    //-----------SORT WIDGETS ARRAY---------------------
    sortWidgets() {
      let length = this.getWidgetOrder ? this.getWidgetOrder.length : 6;
      this.arr = this.getWidgetOrder ? this.getWidgetOrder : [];
      let temp;
      let i;
      let j;
      for (i = 0; i < length; i++) {
        for (j = i + 1; j < length; j++) {
          if (this.arr[i].position > this.arr[j].position) {
            temp = this.arr[i];
            this.arr[i] = this.arr[j];
            this.arr[j] = temp;
          }
        }
      }
    },
    //--------------Round Information----------------------
    async getRoundInformationDate() {
      let id = this.getRoundId;
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/roundInfoByRoundId/${id}`
        );
        this.roundInfo = res;
        this.setRoundInformation(res);
      } catch (error) { }
    },
    //--------------Hole Times By Round ID----------------------
    async getHoleTimes() {
      let id = this.getRoundId;
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/holeTimesByRoundId/${id}`
        );
        this.holeTimesData = res;
      } catch (error) { }
    },
    //-----------------Tag SideBar Header------------------------
    async tagSideBarHeader() {
      let id = this.getRoundId;
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/tagSideBarHeader/${id}`
        );
        console.log("tagSideBarHeader", res.tags[0].isApp);
        this.headerResponse = res;
        this.checkTeetimeSetup();
        this.ViewRoundWidgetLoading = false;
      } catch (error) { }
    },
    //--------------Get Marshal NotesByRoundId---------------
    async setMarshalNotesByRoundId() {
      let id = this.getRoundId;
      this.marshalNotesByRoundId = "";
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/marshalNotesByRoundId/${id}`
        );
        this.marshalNotesByRoundId = res;
        return;
      } catch (error) { }
    },
    //--------------Get Marshal Note Templates-------------------
    async setMarshalNoteTemplates() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/marshalNotesTemplates`
        );
        this.marshalNoteTemplates = res;
      } catch (error) { }
    },
    //-------------GET DEVICE INFO------------------
    async getDeviceInfo() {
      this.hasRecentlyClosedRound = false;
      this.closedRoundId = null;
      try {
        this.deviceId = this.playerData.deviceId;
        const baseUrl = this.$auth.$storage.getLocalStorage("baseUrl");
        const imei = encodeURIComponent(this.deviceId);

        let deviceInfoResponse;
        try {
          deviceInfoResponse = await this.$axios.$get(`${baseUrl}/device/info?imei=${imei}`);
        } catch (innerErr) {
          try {
            deviceInfoResponse = await this.$axios.$get(`${baseUrl}/dashboard/device/info?imei=${imei}`);
          } catch (fallbackErr) {
            deviceInfoResponse = await this.$axios.$get(`${baseUrl}/dashboard/deviceInfo/${this.deviceId}`);
          }
        }

        this.deviceInfo = deviceInfoResponse;
        this.hasRecentlyClosedRound = deviceInfoResponse?.hasRecentlyClosedRound || false;
        this.closedRoundId = deviceInfoResponse?.roundId || null;
      } catch (err) {
        console.error("Error fetching device info:", err);
      }
    },
    //--------------Start Hole Counter----------------------
    async getRoundControlSetup() {
      let payLoad = { deviceId: this.roundControlDeviceId };
      try {
        let result = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/roundControlSetup`,
          payLoad
        );
        this.roundControlSetupData = result;
      } catch (error) {
        console.log("Post Error");
      }
    },
    //----------GET TEETIME BY ROUNDID----------------
    async teetimesByRoundID() {
      try {
        const res = await this.$axios.get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/teetimeByRoundId/${this.getRoundId}`
        );
        this.teetimesByRoundIDStatus = res.status;
        console.log("teetimesByRoundIDStatus", this.teetimesByRoundIDStatus);
        
        if (res.status === 200 && res.data) {
          this.playersAndTeetimes = res.data;
        } else if (res.status === 204) {
          console.log("No content returned (204), preserving existing data");
          if (!this.playersAndTeetimes) {
            this.setWidgetCheck("not-assigned");
          }
        }
      } catch (error) {
        if (error.response) {
          this.teetimesByRoundIDStatus = error.response.status;
          console.error("Error Data:", error.response.data);
          console.log("Error fetching teetimes, preserving existing data");
        } else {
          console.error("Error:", error.message);
        }
      }
    },

    // Determines if the PlayerTeetimeSelect should be displayed based on the current status of teetimes, player data, and widget visibility.
    shouldShowPlayerTeetimeSelect(item) {
      return (
        (this.getTeetimesByCurrentDateStatus === 200 &&
          this.teetimesByRoundIDStatus === 204) ||
        (this.getTeetimesByCurrentDateStatus === 204 &&
          this.teetimesByRoundIDStatus === 204) &&
        this.playerData.roundId &&
        item.visible &&
        this.getWidgetCheck === "not-assigned"
      );
    },

    // Returns true if teetimesByRoundID and teetimesByCurrentDate has status 200, playerData has roundId, item is visible, and widget check is "auto-assigned" or "manual-assigned".
    shouldShowPlayerTimesWidget(item) {
      return (
        this.getTeetimesByCurrentDateStatus === 200 &&
        this.teetimesByRoundIDStatus === 200 &&
        this.playerData.roundId &&
        item.visible &&
        (this.getWidgetCheck === "auto-assigned" ||
          this.getWidgetCheck === "manual-assigned")
      );
    },

    // Returns true if the item is visible and the widget check is edit to display the PlayerTimesManualWidget
    shouldShowPlayerTimesManualWidget(item) {
      return item.visible && this.getWidgetCheck === "edit";
    },
  },
  components: {
    ViewRoundWidget,
    PremiumRoundWidget,
    PremiumHoleTimes,
    DeviceInformation,
    RoundInformationWidget,
    SideBarDraggable,
    PlayerTeetimeSelect,
    BarChart,
    PlayerTimesWidget,
    PlayerAssistanceWidget,
    RoundControlWidget,
    ControlRoundWidget,
    PlayerTimesManualWidget,
    WhiteLoaderIcon,
    VueSlickCarousel,
    Send2WayWidget,
    LoaderIcon,
  },
};
</script>

<style scoped>
.bar-chart-head {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  margin: 0 !important;
  padding-left: 10px;
  color: #ffff;
  /* identical to box height, or 0% */
  text-transform: capitalize;
}

.el-row {
  margin: 0px !important;
}

.custom-dot-class {
  position: sticky;
  right: 0;
  bottom: 0;
  width: auto;
}

.custom-dot-class>li {
  height: 33px;
  margin: 0px !important;
}

.slick-dots li button:before {
  font-family: "slick";
  font-size: 12px;
  line-height: 20px;
  position: absolute;
  top: 0;
  left: 0;
  width: 20px;
  height: 20px;
  content: "•";
  text-align: center;
  opacity: 0.25;
  color: #ffff;
  -webkit-font-smoothing: antialiased;
}

.slick-dots li.slick-active button:before {
  color: #fff;
}

.flex-fixed .slick-track {
  transform: unset !important;
  padding-bottom: 260px !important;
}

/* .slick-slide{
      width: 367px !important;
  } */
</style>
