<template>
  <div>
    <div class="mobile-menu">
      <el-menu collapse-transition="true" menu-trigger="click" unique-opened="true">
        <!-- <img @click="closeMobileNav" src="../../assests/icons/close.svg" class="mobile-nav-close" /> -->
        <!-- <div style="height: 30px"></div> -->
        <div class="mobile-items">
          <NuxtLink to="/messages-notifications" class="align-items-decoration">
            <el-menu-item index="1">
              <img src="~@/assests/icons/mail.svg" alt="" class="img-fluid" />&nbsp;&nbsp;
              <span>Messages</span>
            </el-menu-item>
          </NuxtLink>


          <NuxtLink to="/messages-notifications" class="align-items-decoration">
            <el-menu-item index="2">
              <img src="~@/assests/icons/bell.svg" alt="" class="img-fluid" /> &nbsp;
              <span slot="title">Notifications</span>
            </el-menu-item>
          </NuxtLink>

          <el-menu-item index="3">
            <!-- <img src="~@/assests/icons/eye.svg" alt="" class="img-fluid" /> &nbsp;
            <span slot="title">Show Inactive</span> -->
            <span class="round-switch" @click="activeInactiveRounds()">
              <div class="header-active-user me-2">
                <Transition name="bounce">
                  <img :src="eye" v-if="getActiveInactiveRounds == 'set-active'" key="eye" :style="iconStyle" />
                  <img :src="eyeclosed" v-else key="eyeclosed" :style="iconStyle" />
                </Transition>
              </div>
              <p class="pl-1 m-0" v-if="getActiveInactiveRounds == 'set-active'"> Active </p>
              <p class="pl-1 m-0" v-else>Inactive</p>
            </span>
          </el-menu-item>

          <el-menu-item index="4">
            <img src="~@/assests/icons/search.svg" alt="" class="img-fluid" /> &nbsp;
            <span slot="title">Search</span>
          </el-menu-item>
        </div>

        <div class="profile">
          <!-- <el-menu-item index="8">
            <img src="~@/assests/icons/map-widget.svg" alt="" class="img-fluid" /> &nbsp;
            <span slot="title">Map Widgets</span>
          </el-menu-item> -->

          <el-menu-item index="8" @click="navigate('profilesettings')">
            <img src="~@/assests/icons/setting-widget.svg" alt="" class="img-fluid" /> &nbsp;
            <span slot="title">Profile Settings</span>
          </el-menu-item>
          <el-menu-item index="7" @click="goToContactUs()">
            <img src="~@/assests/icons/contact.svg" alt="" class="img-fluid" />
              &nbsp;
            <span slot="title">Contact Support</span>
          </el-menu-item>

          <el-menu-item index="9" @click="logout()">
            <img src="~@/assests/icons/logout-widget.svg" alt="" class="img-fluid" /> &nbsp;
            <span slot="title">Logout </span>
          </el-menu-item>
        </div>
      </el-menu>
    </div>
  </div>
</template>

<script>
import '../../assests/css/mobile-menu.css'
import { mapMutations, mapGetters } from 'vuex'

export default {
  mounted() {
    this.setActiveInactiveRounds('set-active')
  },
  computed: {
    ...mapGetters('tagSideBar', ['getActiveInactiveRounds']),
  },
  data() {
    return {
      iconStyle: {
        color: 'white',
        width: '20px',
        height: '20px',
      },
      eye: require('../../assests/icons/eye.svg'),
      eyeclosed: require('../../assests/icons/eye-closed.svg'),
    }
  },
  methods: {
    ...mapMutations('tagSideBar', ['setActiveInactiveRounds']),
    //-----------------Logout User--------------------
    async logout() {
      await this.$auth.logout()
      localStorage.removeItem('undefineduser')
      localStorage.removeItem('undefinedloggedIn')
      localStorage.removeItem('undefinedtoken')
      this.$router.push('login')
    },
    //---------------NAVIGATE TO THE PAGE--------------
    navigate(routeName) {
      this.$router.push({ name: routeName })
    },
    goToContactUs() {
      window.open("https://forms.zohopublic.com/tagmarshal/form/Tag40MigrationCustomerSupportTickets/formperma/RjP1FU8YpI4YtxMJecUDhlR-0RGFxb8q6T5Xr6hN4Gc", '_blank');
    },
    //----------------TOGGLE ROUNDS-------------------
    async activeInactiveRounds() {
      if (this.getActiveInactiveRounds == 'set-active') {
        await this.setActiveInactiveRounds('set-inactive')
      } else if (this.getActiveInactiveRounds == 'set-inactive') {
        await this.setActiveInactiveRounds('set-active')
      }
    },
    closeMobileNav() {
      this.$emit('closeMobileNav')
    },
  },
}
</script>

<style scoped>
.align-items-decoration {
  text-decoration: none;
  color: #fff;
}
</style>