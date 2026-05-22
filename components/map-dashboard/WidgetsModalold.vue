<template>
  <div>
    <div class="widgets-modal" v-show="getMapWidgets">
      <p class="widgets-modal-heading">Dashboard Cards</p> <img src="~@/assests/icons/close.svg" @click="mapWidgets()" class="gap-arrow-widgets" />
      <p class="widgets-modal-subheading">Drag the cards lorem ipsum dolor sit amet.</p>
      <el-row class="widgets-modal-row" :gutter="10">
        <el-col class="widgets-modal-col1" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
          <p class="text-white">
            <TimeSchedule />
          </p>
        </el-col>
        <el-col class="" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
          <el-row>
            <el-col class="widgets-modal-col2" :xs="24" :sm="24" :md="24" :lg="24" :xl="24"> </el-col>
          </el-row>
          <el-row class="mt-2">
            <el-col class="widgets-modal-col2" :xs="24" :sm="24" :md="24" :lg="24" :xl="24"> </el-col>
          </el-row>
        </el-col>
      </el-row>

      <el-row class="widgets-modal-row mt-2" :gutter="10">
        <el-col class="widgets-modal-col2" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
          <p class="text-white"></p>
        </el-col>
        <el-col class="" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
          <el-row class="mb-1">
            <el-col class="widgets-modal-col3" :xs="24" :sm="24" :md="24" :lg="24" :xl="24"> </el-col>
          </el-row>
          <el-row>
            <el-col class="" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <el-row>
                <el-col class="widgets-modal-col3 me-1" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
                  <p class="text-white"></p>
                </el-col>
                <el-col class="widgets-modal-col3 ms-2" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
                  <p class="text-white"></p>
                </el-col>
              </el-row>
            </el-col>
          </el-row>
        </el-col>
      </el-row>

      <el-row class="widgets-modal-row mt-2" :gutter="10">
        <el-col class="widgets-modal-col2" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
          <p class="text-white"></p>
        </el-col>
        <el-col class="" :xs="11" :sm="11" :md="11" :lg="11" :xl="11">
          <el-row>
            <el-col class="widgets-modal-col2" :xs="24" :sm="24" :md="24" :lg="24" :xl="24"> </el-col>
          </el-row>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex'
import TimeSchedule from './TimeSchedule.vue'
export default {
  computed: {
    ...mapGetters('mapDashboard', ['getMapWidgets']),
  },
  data() {
    return {
      centerDialogVisible: true,
      close: this.getMapWidgets,
    }
  },
  methods: {
    ...mapMutations('mapDashboard', ['commitMapWidgets']),
    //-----------------MAP WIDGETS---------------------
    mapWidgets() {
      let status = this.getMapWidgets
      this.commitMapWidgets(!status)
    },
  },
  components: {
    TimeSchedule,
  },
}
</script>

<style></style>
