<template>
  <div id="sidebar-menu" v-click-outside="handleClickOutside" class="set-vertical-navbar" :class="{
    'main-sidebar-css': applyMapCss,
    'interaction-sidebar-main': !applyMapCss,
  }">
    <!-- SideBar Menu Start -->
    <el-menu :router="false" default-active="2" :unique-opened="uniqueOpened"
      class="el-menu-vertical-demo main-side-bar" mode="vertical"
      :collapse-transition="true" menu-trigger="click"
      @click.native="collapseMainPage" show-timeout="1000" hide-timeout="1000" :collapse="isCollapse"
      @mouseenter.native="removeCollapse" @mouseleave.native="collapesSideBar()">
      <el-submenu index="'1'">
        <template slot="title">
          <img src="~@/assests/icons/courses.svg" alt="" class="img-fluid" />&nbsp;&nbsp;
          <span slot="title">Courses</span>
        </template>

        <el-menu-item-group>
          <div v-for="(item, dataIndex) in getComputedCourses" :key="dataIndex">
            <el-menu-item :id="dataIndex" :index="`${1 - dataIndex}`" @click="navCourses(item.id)"
              :style="{ color: item.name === activeCourse ? '#89BF40' : '' }">
              {{ item.name }}
            </el-menu-item>
          </div>
        </el-menu-item-group>
      </el-submenu>
      <template v-for="(category, index) in sidebarData">
        <el-submenu :index="`${index}`" class="locked-navigate" :key="index">
          <template slot="title">
            <div>
              <img :src="require(`@/assests/icons/${category.icon}.svg`)" alt="" class="img-fluid" />
              &nbsp;
              <span :slot="`title-${index}`">{{ category.name }} </span>
            </div>

            <span class="unavailable-span" title="Feature Unavailable" v-if="isFeatureUnavailable(category)">
              <img src="@/assests/icons/unavailable-option.svg" class="locked-img" />
            </span>
          </template>
          <el-menu-item v-for="(item, itemIndex) in category.items"
            :disabled="isItemLocked(item) || isItemComingSoon(item)" :key="itemIndex" :index="`${index}-${itemIndex}`"
            @click="navigate(item.path)" class="navigate-upcoming">
            {{ item.name }}

            <span v-if="isItemLocked(item)" class="locked-span" title="Feature Locked">
              Locked
              <img src="@/assests/icons/mainmenu-locked.svg" class="locked-img" />
            </span>

            <span v-if="isItemComingSoon(item)" class="upcoming-span" title="Under Construction">
              Coming Soon
            </span>
          </el-menu-item>
        </el-submenu>
      </template>

      <el-submenu index="'11'">
        <template slot="title">
          <img src="~@/assests/icons/settings-mainmenu.svg" alt="" class="img-fluid" />
          &nbsp;
          <span slot="title">Settings</span>
        </template>
        <el-menu-item-group>
          <el-menu-item class="navigate-upcoming">Show Geofences
            <span @click="toggleGeofences"  class=" ms-2 me-2">
              <span v-if="showGeofences"><img src="~@/assests/icons/eye-button.svg" /></span>
              <span v-else><img src="~@/assests/icons/eye-button-crossed.svg" /></span>
            </span>
          </el-menu-item>
          <el-menu-item class="navigate-upcoming">Show Zones
            <span @click="handleEyeToggle('showZones')"  class=" ms-2 me-2">
              <span v-if="visible.showZones"><img src="~@/assests/icons/eye-button.svg" /></span>
              <span v-else-if="!visible.showZones"><img src="~@/assests/icons/eye-button-crossed.svg" /></span>
            </span>
          </el-menu-item>
          <el-menu-item class="navigate-upcoming">Show/Hide Flags
            <span @click="handleEyeToggle('showFlags')"  class=" ms-2 me-2" >
              <span v-if="visible.showFlags"><img src="~@/assests/icons/eye-button.svg" /></span>
              <span v-else-if="!visible.showFlags"><img src="~@/assests/icons/eye-button-crossed.svg" /></span>
            </span>
          </el-menu-item>
          <el-menu-item class="navigate-upcoming">Show/Hide Superintendent Carts
            <span @click="handleEyeToggle('showSuperintendant')" class=" ms-2 me-2">
              <span v-if="visible.showSuperintendant"><img src="~@/assests/icons/eye-button.svg" /></span>
              <span v-else-if="!visible.showSuperintendant"><img src="~@/assests/icons/eye-button-crossed.svg" /></span>
            </span>
          </el-menu-item>
          <el-menu-item class="navigate-upcoming">Show/Hide Marshal Carts
            <span @click="handleEyeToggle('showMarshal')" class="ms-2 me-2">
              <span v-if="visible.showMarshal"><img src="~@/assests/icons/eye-button.svg" /></span>
              <span v-else-if="!visible.showMarshal"><img src="~@/assests/icons/eye-button-crossed.svg" /></span>
            </span>
          </el-menu-item>
          <el-menu-item class="navigate-upcoming">Show/Hide F&B Carts
            <span @click="handleEyeToggle('showDrinks')" class="ms-2 me-2">
              <span v-if="visible.showDrinks"><img src="~@/assests/icons/eye-button.svg" /></span>
              <span v-else-if="!visible.showDrinks"><img src="~@/assests/icons/eye-button-crossed.svg" /></span>
            </span>
          </el-menu-item>
        </el-menu-item-group>
      </el-submenu>
      <el-submenu index="'12'">
        <template slot="title">
          <img src="~@/assests/icons/knowledgebase.svg" alt="" class="img-fluid" />
          &nbsp;
          <span slot="title">Learning & Support</span>
        </template>
        <el-menu-item-group>
          <el-menu-item @click="goToContactUs()" class="navigate-upcoming">
            Contact Support
          </el-menu-item>
          <el-menu-item @click="goToTalentLMS()" class="navigate-upcoming">
            Tagmarshal Academy
          </el-menu-item>
        </el-menu-item-group>
      </el-submenu>
    </el-menu>
    <!-- SideBar Menu Ends -->
  </div>
</template>

<script>
import { debounce } from "lodash";
import "@/assests/css/main-menu.css";
import "@/assests/css/sidebar-module.css";
import { mapMutations } from "vuex";

export default {
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      applyMapCss: false,
      isCollapse: true,
      isAdvertisementDisabled: true,
      sidebarData: [], // Variable to store the API response data
      course: {
        name: "",
        url: "",
      },
      uniqueOpened: false,
      visible: {
        showZones: false,
        showDrinks: true,
        showFlags: true,
        showMarshal: true,
        showSuperintendant: true,
      },
      sidebarSetupData: null, // Variable to store sidebar setup data
    };
  },
  watch: {
    isShow: {
      handler(newVal) {
        this.isCollapse = !newVal;
      },
      immediate: true,
    },
    isCollapse: {
      handler(newVal) {
        if (!newVal) {
          this.uniqueOpened = false;
          setTimeout(() => {
            this.uniqueOpened = true;
          }, 500);
        }
        this.$emit("sidebarCollapsed", newVal);
      },
      immediate: true,
    },
  },
  computed: {
    //-------------COURSES--------------
    getComputedCourses() {
      let res = this.$auth.$storage.getLocalStorage("userCourses");
      return res ? res : [res.course];
    },
    activeCourse() {
      return this.$auth.$storage.getLocalStorage("activeCourse") || '';
    },
    showZones() {
      return this.$store.getters["mapDashboard/getShowZones"];
    },
    showGeofences() {
      return this.$store.getters["mapDashboard/getShowGeofences"];
    },
  },
  async mounted() {
    // Check for Navigation Timing API support
    if (window.performance) {
      console.info("window.performance works fine on this browser");
      // Check if page is reloaded
      console.info(
        window.performance.navigation.type ===
          window.performance.navigation.TYPE_RELOAD
          ? "This page is Reload"
          : "This page is not Reload"
      );
    } else {
      console.info("Navigation Timing API is not supported in this browser");
    }

    // Call the fetchSidebarSetup method when the component is mounted
    var loadLocalStorageData =
      this.$store.getters["mapDashboard/getSideBarLocalStatus"];
    if (loadLocalStorageData) {
      const storedSidebarData = localStorage.getItem("sidebarData");
      if (storedSidebarData) {
        this.sidebarData = JSON.parse(storedSidebarData);
      } else {
        this.fetchSidebarData();
      }
    } else {
      this.fetchSidebarData();
    }

    if (this.$route.path === "/" || this.$route.path === "/mainmenu") {
      this.applyMapCss = true;
    }

    await this.$store.dispatch("mapDashboard/getFlags");
    this.syncVisibleWithStore();
  },
  methods: {
    ...mapMutations({
      setCurrentUrl: "legacy/setCurrentUrl",
    }),
    ...mapMutations("mapDashboard", ["commitGeoFenceManagement"]),
    goToTalentLMS(){
      window.open("https://tagmarshaltraining.talentlms.com/plus/signup", '_blank');
    },
    goToContactUs() {
      window.open("https://forms.zohopublic.com/tagmarshal/form/Tag40MigrationCustomerSupportTickets/formperma/RjP1FU8YpI4YtxMJecUDhlR-0RGFxb8q6T5Xr6hN4Gc", '_blank');
    },

    handleClickOutside(event) {

      if (this.isCollapse) return;

      if (event.target.closest('#header-tagmarshal')) {
        return;
      }

      this.isCollapse = true;
      this.$emit("sidebarCollapsed", this.isCollapse);
    },
    syncVisibleWithStore() {

      const flags = this.$store.getters["mapDashboard/getAllFlags"];
      if (flags) {
        this.visible.showFlags = flags.showFlags;
        this.visible.showSuperintendant = flags.showSuperintendant;
        this.visible.showMarshal = flags.showMarshal;
        this.visible.showDrinks = flags.showDrinks;
      }
    },
    collapesSideBar () {
      return
    },

    handleEyeToggle(flagKey) {
      if (flagKey === "showZones") {
        this.visible.showZones = !this.visible.showZones;
        localStorage.setItem('showZonesFlags', this.visible.showZones);

        this.$store.dispatch(
          "mapDashboard/setShowZones",
          this.visible.showZones
        );


      } else {
        this.visible[flagKey] = !this.visible[flagKey];
        this.updateFlags();
      }
    },
    //Dashboard Geofence handling
    async handleGeofences() {
      this.showGeofences = !this.showGeofences;
      localStorage.setItem('showGeofencesFlags', this.showGeofences);
      await this.$store.dispatch(
        "mapDashboard/handleGeofence",
        this.showGeofences
      );
    },
    toggleGeofences() {
      this.$store.dispatch(
        "mapDashboard/toggleShowHideGeofences",
        !this.showGeofences
      )
    },

    async updateFlags() {
      const updatedFlags = {
        showFlags: this.visible.showFlags,
        showSuperintendant: this.visible.showSuperintendant,
        showMarshal: this.visible.showMarshal,
        showDrinks: this.visible.showDrinks,
      };

      this.$store.commit("mapDashboard/commitFlags", updatedFlags);
      await this.$store.dispatch("mapDashboard/updateFlags");
    },
    //--------------REMOVE COLLAPSE-------------
    removeCollapse: debounce(function () {
      if (this.$route.path === "/" || this.$route.path === "/mainmenu") {
        // Do nothing or set isCollapse to false
      } else {
        this.isCollapse = false;
        this.$emit("sidebarCollapsed", this.isCollapse);
      }
    }, 200),
    //-------------COLLAPSE--------------------
    collapse: debounce(function () {
      if (this.$route.path === "/" || this.$route.path === "/mainmenu") {
        // Do nothing or set isCollapse to true
      } else {
        this.isCollapse = true; // true if done
        this.$emit("notSidebarCollapsed", this.isCollapse);
      }
    }, 200),
    //---------------COLLAPSE MENUE ON DASHBOARD PAGE------------------
    collapseMainPage() {
      if (this.$route.path == "/" || this.$route.path == "/mainmenu") {
        this.isCollapse = false;
        this.$emit("sidebarCollapsed", this.isCollapse);
      }
    },
    isFeatureUnavailable(category) {
      for (const item of category.items) {
        if (item.active) {
          return false;
        }
      }
      return true;
    },
    //------------ NAVIGATE LOCK ITEMS --------------

    isItemLocked(item) {
      return (
        (item.active == false && item.upcoming == false) ||
        (item.active == false && item.upcoming == true)
      );
    },

    isItemComingSoon(item) {
      return item.upcoming == true && item.active == true;
    },

    //------------ NAVIGATE LEGACY --------------
    navLegacy(uri = "") {
      if (uri === "/shotgunnew") {
        // Emit an event to notify other components to switch to the "Shotgun" tab
        this.$emit("scheduleShotgunClicked");
        // Navigate to the Teetime component
        this.$router.push("/teetime");
      } else {
        // For other URIs, proceed with the original logic
        this.setCurrentUrl(uri);
        this.$router.push(`/legacy?path=${uri}`);
      }
    },
    //-----------NAVIGATE COURSES--------
    async navCourses(id) {
      let user = this.$auth.$storage.getLocalStorage("user");
      if (id == user.course_id) {
        this.$router.push("/");
      } else if (id != user.course_id) {
        await this.switchCourse(id);
        this.$router.push("/");
      }
    },
    //---------------------SWITCH COURSE-------------------------
    async switchCourse(newCourseId) {
      const apiUrl = this.$config.apiUrl;
      let currentCourseId =
        this.$auth.$storage.getLocalStorage("user").course_id;
      let token = this.$auth.$storage.getLocalStorage("userToken");
      let switchData = {
        currentCourseId: currentCourseId,
        courseId: newCourseId,
        userToken: token,
      };
      try {
        const res = await this.$axios.$post(
          `` + apiUrl + `/switchCourse`,
          switchData
        );

        // clear local storage
        this.$auth.$storage.removeLocalStorage("user");
        this.$auth.$storage.removeLocalStorage("userToken");
        this.$auth.$storage.removeLocalStorage("baseUrl");
        this.$auth.$storage.removeLocalStorage("sidebarData");

        this.$auth.$storage.setUniversal("userToken", res.userToken);
        this.$auth.$storage.setUniversal("user", res.user);
        this.$auth.$storage.setUniversal("baseUrl", res.baseUrl);
        const userCourses = res.userCourses;
        const activeCourse = userCourses.find(
          (course) => course.id === res.user.course_id
        );
        this.$auth.$storage.setUniversal(
          "activeCourse",
          activeCourse ? activeCourse.name : ""
        );
        this.$auth.$storage.setUniversal(
          "activeCourseLogo",
          activeCourse ? activeCourse.logo : ""
        );
        if (this.$route.path === "/") {
          // Force page reload if already on '/'
          window.location.reload();
        } else {
          this.$router.push("/");
        }
      } catch (err) {
        this.$vToastify.error("Error switching courses.");
       }
    },

    //----------- NAVIGATE------------------
    navigate(url) {
      // Check if the URL is not empty
      if (url && url.trim() !== "") {
        const basePath = url.split("/"); //first segment after the root (/) this will empty the path
        if (basePath) {
          if (basePath == "staffcarthistory") {
            this.$router.push({ path: "/mainmenu", query: { show: "true" } });
          } else {
            this.$router.push({ path: `/${basePath}` });
          }
        }
      } else {
        // Log an error or display a message indicating that the URL is empty
        console.error("Empty URL provided");
      }
    },
    //------------NAVIGATE AND OPEN DEVICETRACKER------------
    navigateCartHistory(url) {
      this.$store.dispatch("deviceTracker/setOpenDeviceTracker", true);
      this.$router.push({ path: url });
    },

    async fetchSidebarData() {
      try {
        const response = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/dashboard/sidebar/setup`
        );
        this.sidebarData = response;
        localStorage.setItem('sidebarData', JSON.stringify(response));
        this.$store.commit('interactions/setApiResponse', false);
        this.$store.commit('mapDashboard/commitAllowLocalSidebarData', true);

        // Update path for "Staff Cart History" item and log it
        this.sidebarData.forEach((category) => {
          category.items.forEach((item) => {
            if (item.name === "Schedule Shotgun") {
              item.path = "teetimes";
              console.log(
                "Staff Cart History item redirected to teetimes:",
                item
              );
            }
          });
        });
      } catch (error) {
        console.error("Error fetching sidebar setup data:", error);
      }
    },
  },
};
</script>

<style>
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 325px;
  height: 532px !important;
  min-height: 100%;
  overflow: auto !important;
}

.interaction-sidebar-main {
  position: relative !important;
  display: flex !important;
  flex-wrap: wrap !important;
  /* overflow-y: auto; */
  height: 100% !important;
}

.main-sidebar-css {
  position: absolute !important;
  display: flex !important;
  flex-wrap: wrap !important;
  /* overflow-y: auto; */
  height: 100% !important;
}

.main-side-bar {
  height: 100%;
  background: #222222 !important;
  border: none !important;
  padding-top: 70px;
  display: flex !important;
  flex-direction: column !important;
  justify-content: flex-start !important;
  overflow: auto !important;
  /* box-shadow: 0px 5px 5px rgb(0 0 0 / 25%); */
  /* border-radius: 0px 10px 10px 0px; */
}

.el-menu--popup-right-start {
  display: none !important;
}

.navigate-upcoming {
  /* padding-left: 40px; */
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* .navigate-upcoming-block {
  height: 80px !important;
} */

.locked-navigate.is-disabled {
  opacity: unset !important;
  cursor: pointer !important;
  background: 0 0 !important;
  color: #4a4a4a;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.el-menu-vertical-demo:not(.el-menu--collapse) .el-submenu__title {
  padding-left: 40px;
  display: flex;
  align-items: center;
}

.upcoming-span-block {
  color: #222;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  border-radius: 20px;
  background: #ffd700;
  display: block;
  padding: 2px 6px;
  justify-content: center;
  align-items: center;
  width: 95px;
  height: 25px;
}

.upcoming-span {
  color: #222;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  border-radius: 20px;
  background: #ffd700;
  display: flex;
  padding: 2px 6px;
  justify-content: center;
  align-items: center;
  width: 95px;
  height: 25px;
}

.unavailable-span {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 15px;
}

.locked-span {
  color: #222;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  border-radius: 20px;
  background: #4a4a4a;
  display: flex;
  padding: 2px 6px;
  justify-content: center;
  align-items: center;
  width: 70px;
  height: 25px;
}
</style>
