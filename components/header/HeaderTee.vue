<!-- Header Start -->
<template>
  <div id="header-tagmarshal">
    <b-navbar toggleable="lg" type="dark" class="card-bg2" style="padding-left: 25px; padding-right: 25px" sticky>
      <div @click="sideBarToggle()" v-if="showTagmarshalLogo">
        <img :src="logo" class="logo-main-head" />
      </div>

      <b-navbar-toggle target="nav-collapse" ref="mobileNavButton" @click="toggleMobileNav()"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav class="nav-collapse">
        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto icon-text">
          <b-nav-form v-if="this.$route.name === 'mainmenu' || this.$router.currentRoute.path === '/'">
            <span class="header-active-user" @click="activeInactiveRounds()">
              <p class="pl-1 m-0" v-if="getActiveInactiveRounds == 'set-active'"> Active </p>
              <p class="pl-1 m-0" v-else>Inactive</p>
              <div class="header-active-user">
                <Transition name="bounce">
                  <img :src="eye" v-if="getActiveInactiveRounds == 'set-active'" key="eye" :style="iconStyle" />
                  <img :src="eyeclosed" v-else key="eyeclosed" :style="iconStyle" />
                </Transition>
              </div>
            </span>
          </b-nav-form>
          <!-- <b-nav-form>
            <img :src="search" :style="iconStyle" />
          </b-nav-form> -->
          <b-nav-form>
            <div class="testing">
              <b-dropdown id="" class="messages-dropdown user-div" dropleft text="Drop-Left" @show="handleClick(CLASSIFICATION_TYPES.MESSAGE)">
                <template #button-content>
                  <img :src="envlop" :style="iconStyle" style="padding: 3px !important" />
                  <div class="messages-flag">
                    <p class="messages-count">
                      {{ 
                        countNotification.messages >= 100
                          ? '99+'
                          : countNotification.messages
                      }}
                    </p>
                  </div>
                </template>
                <NotificationMessages v-show="showNotificationMessages" @close-widget="handleCloseWidget"
                  @updated-count="updateCount" :loadingNotifications="loadingNotifications" :notifications="userNotifications"
                  :notificationMessage="messageNotificationMessage" />
              </b-dropdown>
            </div>
          </b-nav-form>

          <b-nav-form>
            <b-dropdown id="" class="notifications-dropdown user-div" dropleft text="Drop-Left" @show="handleClick(CLASSIFICATION_TYPES.NOTIFICATION)">
              <template #button-content>
                <img :src="bell" :style="iconStyle" style="padding: 1px !important" />
                <div class="notification-flag">
                  <p class="notification-count">
                    {{ 
                      countNotification.notifications >= 100 
                        ? '99+'
                        : countNotification.notifications
                    }}
                  </p>
                </div>
              </template>
              <NotificationMessages v-show="showNotificationMessages" @close-widget="handleCloseWidget"
                @updated-count="updateCount" :loadingNotifications="loadingNotifications" :notifications="userNotifications"
                :notificationMessage="notificationMessage" />
            </b-dropdown>
          </b-nav-form>

          <b-nav-form>
            <b-dropdown id="dropdown-dropleft" class="dropright user-div" dropleft text="Drop-Left">
              <template #button-content>
                <img :src="user" :style="iconStyle" />
              </template>
              <b-dropdown-item v-if="this.$route.name === 'mainmenu' || this.$router.currentRoute.path === '/'"
                :loading="loading" :disabled="isMapWidgetsDisabled" @click="mapWidgets()" class="widget-header"><img
                  src="../../assests/icons/map-widget.svg" alt="" /> Map Widgets</b-dropdown-item>
              <b-dropdown-item @click="navigate('profilesettings')" :loading="loading" class="widget-header">
                <img src="../../assests/icons/setting-widget.svg" alt="" />
                Profile Settings</b-dropdown-item>
              <b-dropdown-item @click="goToContactUs()" class="widget-header">
                <img src="~@/assests/icons/contact.svg" alt="" />
                  &nbsp;
                Contact Support
              </b-dropdown-item>
              <b-dropdown-item @click="logout" :loading="loading" class="widget-header">
                <img src="../../assests/icons/logout-widget.svg" alt="" />
                Log Out
              </b-dropdown-item>
            </b-dropdown>
          </b-nav-form>
        </b-navbar-nav>
      </b-collapse>
      <MobileNavbar ref="mobileNavbar" v-show="mobileNav" @closeMobileNav="toggleMobileNav" />
    </b-navbar>
    <SoundHelper ref="sound" />
  </div>
  <!-- Header Ends -->
</template>

<script>
import '../../assests/css/teetime.css'
import '../../assests/css/interactions.css'
import '../../assests/css/alerts.css'
import MobileNavbar from '../main-menu/mobile-menu.vue'
import NotificationMessages from '../messages-notifications/dropdown.vue'
import SoundHelper from "../SoundHelper.vue"
import { mapMutations, mapGetters } from 'vuex'

export default {
  data() {
    return {
      CLASSIFICATION_TYPES: Object.freeze({
        MESSAGE: 'Message',
        NOTIFICATION: 'Notification'
      }),
      intervalId : null,
      disableFirstHit : false,
      mobileNav: false,
      showNotificationMessages: true,
      loading: false,
      loadingNotifications: false,
      eyetransition: true,
      countNotification: {},
      messageNotifications: [],
      messageNotificationMessage: '',
      userNotifications: [],
      notificationMessage: '',
      iconStyle: {
        color: 'white',
        width: '20px',
        height: '20px',
      },
      logo: require('../../assests/icons/Tagmarshal-logo.svg'),
      search: require('../../assests/icons/search.svg'),
      envlop: require('../../assests/icons/mail.svg'),
      bell: require('../../assests/icons/bell.svg'),
      user: require('../../assests/icons/carbon_user-avatar-filled.svg'),
      eye: require('../../assests/icons/eye.svg'),
      eyeclosed: require('../../assests/icons/eye-closed.svg'),
       apiData: {
        messages: 0,
        notifications: 0
      },
      previousData: {
        messages: 0,
        notifications: 0
      },
      showTagmarshalLogo : true,
    }
  },
  computed: {
    ...mapGetters('mapDashboard', ['getMapWidgets']),
    ...mapGetters('tagSideBar', ['getActiveInactiveRounds']),

    isMapWidgetsDisabled() {
      return this.$nuxt.$route.path !== '/' && this.$nuxt.$route.path !== '/mainmenu'
    },
  },

  mounted() {
    document.addEventListener('click', this.closeMobileNavOnClick)
    this.intervalId = setInterval(() => {
      this.notificationCount();
     },10 * 3000);
    this.notificationCount()
       if (this.$route.path === "/" || this.$route.path === "/mainmenu") {
       this.$store.commit('interactions/setApiResponse',true);
      }else{
        this.$store.commit('interactions/setApiResponse',false);
      }
  },
  beforeDestroy() {
    document.removeEventListener('click', this.closeMobileNavOnClick)
      if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },

  methods: {
    handleClick(classification) {
      this.getUserNotifications(classification);
      this.toggleNotificationMessages();
    },
    handleCloseWidget() {
      this.showNotificationMessages = false;
    },
    toggleNotificationMessages() {
      this.showNotificationMessages = true;
    },
    async notificationCount() {
      try {
        this.previousData = this.apiData
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/usernotification/notificationCount/`);

        if (res?.alertSound === true && 
            (res.messages > this.countNotification.messages || res.notifications > this.countNotification.notifications)) {
          this.$refs.sound.playTone(880, 1, 0.4, 'sine');
        }
        this.updateNotificationCounts(res);
        this.countNotification = res;
      } catch (err) { }
    },
    updateNotificationCounts(data) {
      if(this.disableFirstHit){
          if (data.messages > this.previousData.messages) {
        this.$vToastify.success('Received New messages');
        this.countNotification = data;
      }
      if (data.notifications > this.previousData.notifications) {
        this.$vToastify.success('Received New notifications');
        this.countNotification = data;
      }
      }
      this.previousData.messages = data.messages;
      this.previousData.notifications = data.notifications;
      this.disableFirstHit = true;
    },
    //-------------------UPDATE ALERTS COUNT--------------------------
    updateCount(newCount) {
      this.countNotification = {}
      this.countNotification = newCount
    },
    //-------------------GET USER NOTIFICATIONS------------------------
    async getUserNotifications(classification) {
      try {
        this.loadingNotifications = true;

        let url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/usernotification/getUserNotifications`;

        if (classification) {
          url += `?classification=${classification}`;
        }

        const res = await this.$axios.$get(url);
        this.userNotifications = res;

        if (res.message === 'You have no new Notifications or Messages') {
          this.notificationMessage = res.message;
        }
      } catch (err) {
        console.error('Error fetching user notifications:', err);
        this.$vToastify.error('Failed to load notifications');
      } finally {
        this.loadingNotifications = false
      }

    },
    closeMobileNavOnClick(event) {
      const mobileNavbarElement = this.$refs.mobileNavbar.$el
      const buttonElement = this.$refs.mobileNavButton.$el
      if (mobileNavbarElement && !mobileNavbarElement.contains(event.target) && !buttonElement.contains(event.target)) {
        this.mobileNav = false
      }
    },

    //------------------TAG SIDEBAR-------------------
    ...mapMutations('tagSideBar', ['setActiveInactiveRounds', 'setCloseWidget']),

    //-----------------MAP DASHBOARD------------------
    ...mapMutations('mapDashboard', ['commitMapWidgets']),

    //-----------------Logout User--------------------
    async logout() {
      this.loading = true
      await this.$auth.logout()
      // clear storage
      this.$auth.$storage.removeUniversal('user');
      this.$auth.$storage.removeUniversal('token');
      this.$auth.$storage.removeUniversal('loggedIn');
      this.$auth.$storage.removeUniversal('baseUrl');
      this.$auth.$storage.removeUniversal('userToken');
      this.$auth.$storage.removeUniversal('legacyToken');
      this.$auth.$storage.removeUniversal('legacyCourse');
      this.$auth.$storage.removeUniversal('userCourses');
      this.$auth.$storage.removeUniversal('associates');
      localStorage.clear();
      localStorage.removeItem('processedData');
      this.$auth.$storage.removeCookie('XSRF-TOKEN', false);
      this.$router.push({
        name: 'login',
      })
      this.$store.commit('interactions/setApiResponse',false);
    },
    //-----------------TOGGLE SIDEBAR----------------
    sideBarToggle() {
     let checkSideBarData =  this.$store.getters['interactions/getSidebarData'];
      this.mobileNav = false
      if(checkSideBarData == false ){
        this.$emit('sideBarToggle');
      }

    },
    //----------------TOGGLE MOBILE NAVBAR-------------
    toggleMobileNav() {
      this.mobileNav = !this.mobileNav
    },
    //----------------TOGGLE ROUNDS-------------------
    async activeInactiveRounds() {
      if (this.getActiveInactiveRounds == 'set-active') {
        await this.setActiveInactiveRounds('set-inactive')
      } else if (this.getActiveInactiveRounds == 'set-inactive') {
        await this.setActiveInactiveRounds('set-active')
      }
    },
    //-----------------MAP WIDGETS---------------------
    mapWidgets() {
      // if (!this.loading) {
      //   let status = this.getMapWidgets
      // this.commitMapWidgets(!status)
      // }

      const status = !this.getMapWidgets
      this.commitMapWidgets(status)
    },
    //----------------CLOSE WIDGETS--------------------
    closeWidgets() {
      if (this.getMapWidgets) {
        this.setCloseWidget(true)
      }
    },
    //---------------NAVIGATE TO THE PAGE--------------
    navigate(routeName) {
      this.$router.push({ name: routeName })
    },
    goToContactUs() {
      window.open("https://forms.zohopublic.com/tagmarshal/form/Tag40MigrationCustomerSupportTickets/formperma/RjP1FU8YpI4YtxMJecUDhlR-0RGFxb8q6T5Xr6hN4Gc", '_blank');
    },
  },
  components: {
    MobileNavbar,
    NotificationMessages,
    SoundHelper
  },
}
</script>

<style>
@media screen and (max-width: 991px) and (min-width: 350px) {
  .logo-main-head {
    width: auto !important;
  }
}

.logo-main-head {
  width: 150px !important;
  cursor: pointer !important;
}

.bounce-enter-active {
  animation: bounce-in 0.1s;
}

.dropdown-menu {
  padding: 0px !important;
}

.bounce-leave-active {
  animation: bounce-in 0s reverse;
}

@keyframes bounce-in {
  0% {
    transform: scale(0);
  }

  50% {
    transform: scale(1.25);
  }

  100% {
    transform: scale(1);
  }
}
</style>
