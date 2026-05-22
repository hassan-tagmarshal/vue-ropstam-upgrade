<template>
  <div class="reporting-dialogs"> 
    <div class="el-dialog-cutome">
      <div class="el-dialog__title padding__title">Reporting</div>
      <div class="user-info-border m-2">
        <el-row class="align-conditions">
          <el-col :xs="24" :sm="24" :md="24" :lg="21" :xl="21">
            <div class="grid-content bg-purple user-name"> Daily Pace Report Email </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="2" :xl="2" style="text-align: end">
            <label class="switch">
              <input ref="dailyProblemGroup" id="dailyProblemGroup" type="checkbox" :checked="dailyProblemGroup"
                @click.stop="updateReportSettings($event, 'dailyProblemGroup')" />
              <span class="slider round text-center">
                <span class="switch-button-tee" ref="on_span">On</span>
                <span class="switch-button-tee" ref="off_span">Off</span>
              </span>
            </label>
          </el-col>
        </el-row>
        <div class="border_div"></div>
        <el-row class="align-conditions">
          <el-col :xs="24" :sm="24" :md="24" :lg="21" :xl="21">
            <div class="grid-content bg-purple user-name"> Weekly Pace Report Email </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="2" :xl="2" style="text-align: end">
            <label class="switch">
              <input type="checkbox" ref="weeklyPaceReport" :checked="weeklyPaceReport"
                @click.stop="updateReportSettings($event, 'weeklyPaceReport')" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>

      
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="el-dialog-cutome">
      <div class="el-dialog__title padding__title">Credits</div>
      <div class="user-info-border m-2">
        <el-row class="align-conditions">
          <el-col :xs="24" :sm="24" :md="24" :lg="21" :xl="21">
            <div class="grid-content bg-purple user-name"> Texts </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="2" :xl="2" style="text-align: end">
            <div>{{ reportSettings.textCreditLimit }}</div>
          </el-col>
        </el-row>
        <div class="border_div"></div>
        <el-row class="align-conditions">
          <el-col :xs="24" :sm="24" :md="24" :lg="21" :xl="21">
            <div class="grid-content bg-purple user-name"> Call </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="2" :xl="2" style="text-align: end">
             <div>{{ reportSettings.callCreditLimit }}</div>      
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>
<script>
import TimePicker from 'vue2-timepicker';
import 'vue2-timepicker/dist/VueTimepicker.css'; // You can customize this CSS


export default {
  components: {
    TimePicker,
  },

  name: 'UserDetalis',
  data() {
    return {
      reportSettings: '',

    }
  },
  computed: {
    dailyProblemGroup() {
      return this.reportSettings ? this.reportSettings.dailyProblemGroup : ''
    },
    weeklyPaceReport() {
      return this.reportSettings ? this.reportSettings.weeklyPaceReport : ''
    },
  },
  mounted() {
    this.getUserReportSettings()
  },
  methods: {
    //----------------GET REPORT SETTINGS-----------------------
    async getUserReportSettings() {
      try {
        this.reportSettings = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/userReportSettings`)
      } catch (err) { }
    },
    //----------------UPDATE REPORT SETTINGS---------------------
    async updateReportSettings(event, tagRef) {
      this.handleCheckActiveToggle(event)
      let data = ''
      let status = this.$refs[tagRef].checked
      if (tagRef == 'weeklyPaceReport') {
        data = {
          weeklyPaceReport: status,
        }
      }
      if (tagRef == 'dailyProblemGroup') {
        data = {
          dailyProblemGroup: status,
        }
      }
      try {
        await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/userReportSettings`, data)
      } catch (err) { }
    },
    //-----------------HANDLE SWITCH---------------------
    handleCheckActiveToggle(event) {
      if (event.target.checked) {
        event.target.nextElementSibling.children[0].style.visibility = 'visible'
        event.target.nextElementSibling.children[1].style.visibility = 'hidden'
      } else {
        event.target.nextElementSibling.children[0].style.visibility = 'hidden'
        event.target.nextElementSibling.children[1].style.visibility = 'visible'
      }
    },
  },
}
</script>

<style scoped>
  .reporting-dialogs {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .el-dialog-cutome {
    color: azure;
  }
</style>
