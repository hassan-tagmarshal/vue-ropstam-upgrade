<template>
  <div class="player-times-widget" @dragover.stop>
    <!-- Player Times Widget Start -->
    <div class="sidebar-module-main bar-main">
      <div class="players-round-left">
        <p>Players & Teetimes </p> <span v-if="getTeetimesByRoundID && getTeetimesByRoundID.autoAssigned"> auto-assigned <img src="~@/assests/icons/verified.svg" alt="" /> </span>
      </div>

      <el-row :gutter="10" class="settings-players-information-row">
        <el-col :xs="24" :sm="24" :md="10" :lg="8" :xl="8">
          <div class="grid-content bg-purple start-info players-time">
            <p v-if="teetime != 'NA'">{{ teetime }} <span>Teetime</span></p>
            <p v-if="teetime == 'NA'"><span>Unassigned Teetime</span></p>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12" :lg="16" :xl="16">
          <div class="grid-content bg-purple start-info players-details">
            <template v-if="getTeetimesByRoundID">
              <p class="players-trackmap" v-for="(item, index) in getTeetimesByRoundID.players" :key="index">
                {{ item.firstname + ' ' + item.surname }}
              </p>
            </template>
          </div>
        </el-col>
      </el-row>
      <!--  Round Information Widget  Ends -->
    </div>
    <!-- Player Times Widgets Ends -->
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'
import { mapActions, mapGetters } from 'vuex'
import { nextTick } from 'vue'

export default {
  mounted() {
    this.getTeetimeByRoundIdAction()
  },
  computed: {
    ...mapGetters('tagSideBar', ['getWidgetOrder']),
    autoAssigned() {
      this.getTeetimesByRoundID ? this.getTeetimesByRoundID.autoAssigned : ''
    },
    getRoundId() {
      return this.$route.params.id ? this.$route.params.id : ''
    },
    teetime() {
      return this.getTeetimesByRoundID ? (this.getTeetimesByRoundID.time ? this.getTeetimesByRoundID.time : 'NA') : 'NA'
    },
  },
  data() {
    return {
      getTeetimesByRoundID: '',
      isShow: false,
      seen: true,
      showPlayerTimesManualWidget: '',
      playerTimesWidget: '',
      playersAndTeetimes: '',
    }
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    //-----------GET TEETIMES BY ROUNDID-------------
    async getTeetimeByRoundIdAction() {
      const payload = {
        url: '/dashboard/teetimeByRoundId/' + this.getRoundId + '',
      }
      const response = await this.index(payload)
      this.getTeetimesByRoundID = response.data
    },
  },
}
</script>
