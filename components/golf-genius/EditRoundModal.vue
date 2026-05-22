<template>
  <div>
    <!-- Edit Round Dialog Box Start -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="isModalVisible"
      @close="closeDialog"
      width="80%"
      class="golfgenius-dialog-box"
      ref="dialog"
    >
      <!-- Custom header slot -->
      <template v-slot:title>
        <div class="custom-dialog-header">
          <div class="left-content">
            <div class="edit-round-title-heading my-2">
              {{ eventName.toUpperCase() }}
            </div>
            <div class="edit-round-title my-2">
              <h4 class="text-light">{{ roundName.toUpperCase() }}</h4>
            </div>
          </div>
          <div class="right-content">
            <span class="switch-text-class" style="padding-right:10px;">Active</span>
            <label class="switch">
              <input type="checkbox" v-model="isActive">
              <span class="slider round text-center">
                <span class="switch-button-tee-on" v-if="isActive">On</span>
                <span class="switch-button-tee-off" v-else>Off</span>
              </span>
            </label>
          </div>
        </div>
        <el-divider class="divider-class"></el-divider>
      </template>

      <div class="dialog-body-content">
        <el-row :gutter="20">
          <el-col :span="24">
            <div class="settings-option">
              <span style="font-family: Barlow Condensed;">Mobile Score Entry</span>
              <!-- <el-switch v-model="isMobileScoreEntry" active-color="#89BF40"></el-switch> -->
              <label class="switch">
                <input type="checkbox" v-model="isMobileScoreEntry">
                <span class="slider round text-center">
                  <span class="switch-button-tee-on" v-if="isMobileScoreEntry">On</span>
                  <span class="switch-button-tee-off" v-else>Off</span>
                </span>
              </label>
            </div>
          </el-col>
        </el-row>
      </div>

      <div class="dialog-body-content">
        <el-row :gutter="20">
          <el-col :span="24">
            <div class="settings-option">
              <span style="font-family: Barlow Condensed;">Attending by default</span>
              <!-- <el-switch v-model="isDefaultAttend" active-color="#89BF40"></el-switch> -->
              <label class="switch">
                <input type="checkbox" v-model="isDefaultAttend">
                <span class="slider round text-center">
                  <span class="switch-button-tee-on" v-if="isDefaultAttend">On</span>
                  <span class="switch-button-tee-off" v-else>Off</span>
                </span>
              </label>
            </div>
          </el-col>
        </el-row>
      </div>

      <el-divider class="divider-class"></el-divider>
      <div class="dialog-footer">
        <span class="me-4 goaltime-cancel" @click="closeDialog">Exit</span>
        <el-button class="user-add-dialogue" type="primary" @click="saveRoundSettings"><img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Save
        </el-button>
      </div>
    </el-dialog>
    <!-- Edit Round Dialog Box End -->
  </div>
</template>

<script>
export default {
  props: {
    editDialogVisible: Boolean,
    dialogTitle: String,
    eventName: String,
    roundData: {
      type: Object,
      default: () => ({})
    },
  },
  data() {
    return {
      isModalVisible: this.editDialogVisible,
      isActive: this.roundData ? this.roundData.active : false,
      isMobileScoreEntry: this.roundData? this.roundData.scoringEnabled : false,
      isDefaultAttend: this.roundData? this.roundData.attendingByDefault : false,
    };
  },
  watch: {
    editDialogVisible(newVal) {
      this.isModalVisible = newVal;
    },
    'roundData.active': function (newVal) {
      this.isActive = newVal;
    },
    'roundData.settings.scoringEnabled': function (newVal) {
      this.isMobileScoreEntry = newVal;
    },
    'roundData.settings.attendingByDefault': function (newVal) {
      this.isDefaultAttend = newVal;
    },
  },
  methods: {
    closeDialog() {
      this.isModalVisible = false;
      this.$emit('closeEditModal');
    },
    saveRoundSettings() {
      const token = this.$auth.$storage.getLocalStorage('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      this.$axios.patch(`/golfgenius/rounds/${this.roundData.id}`, {
        active: this.isActive,
        settings: {
          attendingByDefault: this.isDefaultAttend,
          scoringEnabled: this.isMobileScoreEntry
        }
      }, { headers })
        .then(response => {
          this.$emit('roundUpdated', response.data);
          this.$vToastify.success('Saved Successfully!');
          this.closeDialog();
        })
        .catch(error => {
          this.$vToastify.error('Failed to update round settings: ' + error.message);
          console.error('Failed to update round settings:', error);
        });
    },
  },
  computed: {
    roundName() {
      return this.roundData ? this.roundData.name : 'No Name';
    }
  },
  mounted() {
    console.log('Modal round data:', this.roundData);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateDialogWidth);
  }
};
</script>
<style scoped>
.add-edit-dialog {
  border-radius: 10px !important;
  /* Center the dialog horizontally and vertically */
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  /* margin: 0; */
  /* Override Element UI's default positioning */
  position: fixed !important; 
  top: 0 !important;
  left: auto !important;
  right: auto !important;
}

::v-deep .el-dialog__wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

::v-deep .el-dialog {
  margin: 0 !important;
}

::v-deep .el-dialog__header {
  background-color: #222222;
}

::v-deep .el-dialog__body {
  background-color: #222222;
}

.custom-dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #222222;
  color: white;
  padding: 10px 20px;
}

.right-content {
  display: flex;
  align-items: center;
  margin-left: -20px;
}

.edit-round-title {
  font-weight: bold;
  font-size: 1.25rem;
  text-transform: uppercase;
  font-family: Barlow Condensed;
}

.edit-round-title-heading {
  font-family: Barlow Condensed;
  font-size: 12px;
  font-weight: 600;
  line-height: 12px;
  text-align: left;
  color: #adadad;
}

.divider-class {
  background-color: #ffffff !important;
  margin: 10px 0;
}

.dialog-body-content {
  background-color: #353535;
  color: white;
  padding: 10px;
  margin-bottom: 20px;
  border-radius: 12px;
}

.settings-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.settings-option span {
  display: block;
  color: #FFFFFF;
}

.dialog-footer {
  padding: 20px;
  text-align: right;
  background-color: #222222;
}

.dialog-footer .el-button {
  margin-right: 10px;
  padding: 10px 10px;
}

.el-button--primary {
  background-color: #89BF40;
  border-color: #89BF40;
}

::v-deep .swith-dialog {
  padding-bottom: 10px !important;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}
.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}
.switch-button-tee-on {
  top: 1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}
.switch-button-tee-off {
  top: 1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}
.switch input:checked + .slider {
  background-color: #89bf40;
}
.switch input:checked + .slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}
.switch .slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}
.switch .slider.round {
  border-radius: 34px;
  width: 50px !important;
  height: 25px !important;
}
.switch .slider.round:before {
  border-radius: 50%;
}
.switch-button-tee {
  top: 1px !important;
}

.golfgenius-dialog-box{
  border-radius: 25px !important;
  max-width: 544px;
  margin: auto;
}

  @media screen and (max-width: 1199px) {
    .golfgenius-dialog-box{
    width: 40%;
  } 
}

.goaltime-table .add-edit-dialog .el-dialog {
  height: auto !important;
  font-family: "Roboto" !important;
  font-style: normal !important;
  font-weight: 400 !important;
  font-size: 16px !important;
  line-height: 10px !important;
  border-radius: 10px !important;
  background-color: #222222 !important;
}
</style>