<template>
  <div class="p-2">
    <div class="notifications-header">
      <p>Notifications & Messages</p>
      <!-- <li v-for="notification in notifications" :key="notification.id">
        {{ notification.type }}
      </li> -->
      <!-- {{notifications}} -->
      <img class="notification-close-icon" src="../../assests/icons/notification-close.png" alt=""
        @click="closeWidget" />
    </div>
    <hr class="notification-header-line" />

    <div  class="notifications-container">
      <div v-if="loadingNotifications" class="loader-container-notifications">
      <WhiteLoaderIcon />
    </div>
      <div v-else class="notifications-content">
        <div class="notifications-scroll">
          <div v-if="notificationMessage" class="notification-message">
            <p>{{ notificationMessage }}</p>
          </div>
          <!-- Notification -->
          <div v-for="(notification) in notifications" :key="notification.id">
            <template>
              <div class="notification-box">
                <div class="notification-header">
                  <img class="notification-type-icon" :src="getNotificationIconUrl(notification.icon)" />
                  <p class="notification-title"><b>{{ notification.title }}</b> </p>
                  <p class="notification-time">{{ notification.time }}</p>
                  <img class="notification-icon" :src="notificationIconUrl(notification.classification)" alt="" />

                </div>
                <div class="notification-content">
                  <p>{{ notification.body }}</p>
                </div>
                <hr class="notification-line" v-if="notification.section || notification.user" />
                <div class="notification-hole" v-if="notification && (notification.section || notification.user)">
                  <span class="d-flex w-50 py-2">
                    <img class="notification-type-icon" v-if="notification.section"
                      src="../../assests/icons/notification-hole.png" alt="" />
                    <p class="notification-title hole-info  mb-0">{{ notification.section }} </p>
                  </span>

                  <span class="d-flex w-50 py-2">
                    <img class="hole-interaction" v-if="notification && notification.user"
                      src="../../assests/icons/hole-interaction.png" alt="" />
                    <p class="notification-player mb-0">{{ notification.user }}</p>
                  </span>
                </div>
                <hr class="notification-line" />

                <div class="notification-footer">
                  <button @click="dismissNotification(notification.id)" class="dismiss-btn" type="button">
                    {{ notification.buttons[1] }}
                  </button>
                  <button class="round-btn notification-ref" type="button">
                    <img src="../../assests/icons/round-view.svg" alt="" />
                    <NuxtLink :to="getNotificationLink(notification)" target="_blank">
                      {{ notification.buttons[0] }}
                    </NuxtLink>
                  </button>
                </div>
              </div>
            </template>
          </div>
          <!-- Message -->
          <!-- <div v-for="notification in notifications" :key="notification.id">
            <template v-if="notification.type === 'messages'">
              <div class="message-box">
                <div class="notification-header">
                  <img class="notification-type-icon" src="../../assests/icons/interaction-notification.svg" alt="" />
                  <p class="notification-title">2Way Message (In) - Tag #18 </p>
                  <p class="notification-time">3h ago</p>
                  <img class="message-icon" src="../../assests/icons/message-icon.png" alt="" />
                </div>
                <div class="notification-content">
                  <p>+11 Had trouble with cart not going on hole 7. </p>
                </div>
                <hr class="notification-line" />
                <div class="notification-hole">
                  <img class="notification-type-icon" src="../../assests/icons/notification-hole.png" alt="" />
                  <p class="notification-title hole-info">Hole 6 - Fairway </p>
                  <img class="hole-interaction" src="../../assests/icons/hole-interaction.png" alt="" />
                  <p class="notification-player">Ray Johnson</p>
                </div>
                <hr class="notification-line" />
                <div class="notification-footer">
                  <button class="dismiss-btn" type="button" disabled>Dismiss</button>
                  <button class="round-btn" type="button" disabled>
                    <img src="../../assests/icons/notification-reply.png" alt="" />
                    Reply
                  </button>
                </div>
              </div>
            </template>
          </div> -->


        </div>


        <div class="notification-footer-footer mt-2 mb-2">
          <button @click="dismissAllNotifications" class="dismiss-all-btn" type="button">Dismiss All</button>
          <button @click="navigate('messages-notifications')" class="view-all-btn" type="button">
            <img src="../../assests/icons/view-all.png" alt="" />
            View All
          </button>
        </div>
      </div>
    </div>
    <SoundHelper ref="sound" />
  </div>
</template>
<script>

import WhiteLoaderIcon from "~/components/svgs/WhiteLoaderIcon.vue";
import SoundHelper from "../SoundHelper.vue"
export default {
  components: {
    WhiteLoaderIcon,
    SoundHelper
  },
  props: {
    notifications: {
      type: Array,
      default: null,
    },
    notificationMessage: String,
    loadingNotifications: Boolean,
  },
  data() {
    return {
      updatedNotificationCount: {},
    }
  },
  computed: {

    getNotificationIconUrl() {
      return (icon) => {
        if (icon === 'marshal') {
          return require('../../assests/icons/marshal-icon.svg');
        } else if (icon === 'superintendent') {
          return require('../../assests/icons/superintendent-icon.svg');
        } else if (icon === 'fnb') {
          return require('../../assests/icons/food-icon.svg');
        } else if (icon === 'administrator') {
          return require('../../assests/icons/superintendent-icon.svg');
        }
        else if (icon === 'geofence-breach') {
          return require('../../assests/icons/superintendent.svg');
        }
      };
    },

    notificationIconUrl() {
      return (icon) => {
        if (icon === 'Notification') {
          return require('../../assests/icons/notification-icon.svg');
        } else {
          return require('../../assests/icons/message-icon.png');
        }
      }
    },
    shouldDisplayNotification() {
      return this.notification.section || this.notification.user;
    },
  },

  methods: {
    //---------------Returns the link for a notification based on its buttons and round information.--------------
    getNotificationLink(notification) {
      if (notification.buttons[0] === "View Round" && notification.round) {
        return '/trackmap/' + notification.round;
      }
      else if (notification.buttons[0] === "Reply") {
        let tagNumber = '';
        if (notification.title && notification.title.includes('Tag #')) {
          const tagMatch = notification.title.match(/Tag #([\w\d]+)/);
          if (tagMatch && tagMatch[1]) {
            tagNumber = tagMatch[1];
          }
        }
        
        return {
          path: '/send2waymessage/',
          query: { tag: tagNumber }
        };
      } else if (notification.buttons[0] === "View Orders") {
        return '/orders';
      }
      else {
        return '#';
      }
    },


    closeWidget() {
      // Your existing code
      // alert('Close');
      this.$emit('close-widget');

    },
    //---------------DISMISS ALERT--------------
    async dismissNotification(notificationId) {

      const payload = {
        notificationId: notificationId,
      };
      try {
        const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/usernotification/dismissNotification`, payload);
        const index = this.notifications.findIndex(notification => notification.id === notificationId);
        if (index !== -1) {
          this.notifications.splice(index, 1);
          this.notificationCount()
        }
      } catch (error) { }
    },
    //-------------------UPDATE NOTIFICATION COUNT------------------------
    async notificationCount() {
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/usernotification/notificationCount/`)
        this.updatedNotificationCount = res
        this.$emit('updated-count', this.updatedNotificationCount);
        if (res.alertSound === true) {
          this.$refs.sound.playTone(880, 1, 0.4, 'sine');
        }
      } catch (err) { }
    },
    //------------------DISMISS ALL ---------------------
    async dismissAllNotifications() {
      try {
        const baseUrl = this.$auth.$storage.getLocalStorage('baseUrl');
        const url = `${baseUrl}/usernotification/dismissNotification`;

        const response = await this.$axios.$post(url, {
          dismissAll: true
        });

        this.notifications = [];
        this.notificationCount()

      } catch (error) {
        // Handle errors
        console.error(error);
      }
    },
    //---------------NAVIGATE TO THE PAGE--------------
    navigate(routeName) {
      this.$router.push({ name: routeName })
    },
    getImage(index) {
      return this.iconUrls[index]
    }
  },
}
</script>
<style scoped>

.loader-container-notifications   {  
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.notification-ref>a {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  text-decoration: none;
  color: #ffff;
  background-color: transparent !important;

}
::v-deep .nuxt-link-active{
  display: block !important;
}
::v-deep .notification-footer .round-btn{

    background: #89bf40;
    color: #ffffff;
    width: inherit;
    display: flex;

    padding: 5px 12px 4px 12px !important;
    border-radius: 4px;
    grid-gap: 8px;
    gap: 8px;
    margin-right: 15px;
    border: 0px;
    align-items: center;
    justify-content: center;

}
</style>
