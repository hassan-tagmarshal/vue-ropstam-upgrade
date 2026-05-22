<template>
  <div class="settings-container" v-loading="isLoading" element-loading-background="rgba(0, 0, 0, 0.8)" id="pace-disruptors-settings">

    <div class="settings-layout">
      <!-- Left Side: Settings -->
      <div class="settings-column settings-left">
        <h2 class="section-title"> Settings</h2>
        <div class="settings-group">

          <div class="setting-item">
            <div class="setting-label">
              <span>+/- Schedule Time Threshold</span>
            </div>
            <div class="setting-control number-display">
              <div class="number-circle decrease" @click="decrementValue('paceThreshold')">
                <i class="el-icon-minus"></i>
              </div>
              <input
                class="number-value"
                type="number"
                max="30"
                @change="updateField('paceThreshold', $event.target.value)"
                :value="settings.paceThreshold"
              />
              <div class="number-circle increase" @click="incrementValue('paceThreshold')">
                <i class="el-icon-plus"></i>
              </div>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-label">
              <span>+/- Positional Gap Threshold</span>
            </div>
            <div class="setting-control number-display">
              <div class="number-circle decrease" @click="decrementValue('positionThreshold')">
                <i class="el-icon-minus"></i>
              </div>
              <input
                class="number-value"
                type="number"
                max="30"
                @change="updateField('positionThreshold', $event.target.value)"
                :value="settings.positionThreshold"
              />
              <div class="number-circle increase" @click="incrementValue('positionThreshold')">
                <i class="el-icon-plus"></i>
              </div>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-label">
              <span>Ignore Last 3 Holes</span>
            </div>
            <div class="setting-control">
              <label class="switch">
                <input type="checkbox" :checked="settings.ignoreLast3Holes" @change="toggleSetting('ignoreLast3Holes')" style="display: none" />
                <span class="slider round text-center">
                  <span class="switch-button-tee-on" v-if="settings.ignoreLast3Holes">On</span>
                  <span class="switch-button-tee-off" v-else>Off</span>
                </span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-label">
              <span>Disable Automated Messaging</span>
            </div>
            <div class="setting-control">
              <label class="switch">
                <input type="checkbox" :checked="settings.disableAutomatedMessaging" @change="toggleSetting('disableAutomatedMessaging')" style="display: none" />
                <span class="slider round text-center">
                  <span class="switch-button-tee-on" v-if="settings.disableAutomatedMessaging">On</span>
                  <span class="switch-button-tee-off" v-else>Off</span>
                </span>
              </label>
            </div>
          </div>


          <div class="setting-item">
            <div class="setting-label">
              <span>Starter Gap</span>
            </div>
            <div class="setting-control number-display">
              <div class="number-circle decrease" @click="decrementValue('starterGapThreshold')">
                <i class="el-icon-minus"></i>
              </div>
              <input
                class="number-value"
                type="number"
                max="30"
                @change="updateField('starterGapThreshold', $event.target.value)"
                :value="settings.starterGapThreshold"
              />
              <div class="number-circle increase" @click="incrementValue('starterGapThreshold')">
                <i class="el-icon-plus"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="setting-item save-btn-container">
            <el-button type="primary" @click="saveSettings" class="save-btn" :loading="isLoading" :disabled="!hasSettingsChanges || isLoading">
              <img :src="saveIcon" alt="Save Icon" class="save-icon" />
              <span>Save</span>
            </el-button>
          </div>
      </div>

      <!-- Right Side: Active Time -->
      <div class="settings-column settings-right">
        <h2 class="section-title">Active Time / Days</h2>
        <div class="settings-group">

          <ActiveTimes
              :activeTimePreset="activeTimeDays"
              @updateTimeDays="updateTimeDays"
              @addNewActiveTime="addNewActiveTime"
            />
        </div>
        <div class="setting-item save-btn-container">
            <el-button type="primary" @click="saveActiveTime" class="save-btn" :loading="isLoading" :disabled="!hasActiveTimeChanges || isLoading">
              <img :src="saveIcon" alt="Save Icon" class="save-icon" />
              <span>Save</span>
            </el-button>
          </div>
      </div>
  </div>
</div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import ActiveTimes from './ActiveTimes.vue'

export default {
  name: 'PaceDisruptorsSettings',
  components: {
    ActiveTimes
  },
  data() {
    return {
      saveIcon: require('@/assests/icons/save-changes.svg'),
      hasSettingsChanges: false,
      hasActiveTimeChanges: false,
      isInitialized: false,
    }
  },
  computed: {
    ...mapGetters({
      settings: 'paceDisruptorsSettings/getSettings',
      activeTimeDays: 'paceDisruptorsSettings/getActiveTimeDays',
      isLoading: 'paceDisruptorsSettings/getIsLoading',
      error: 'paceDisruptorsSettings/getError'
    })
  },
  async mounted() {
    await this.fetchSettings()
    this.setupMobileScrolling()
    
    // Set initialized flag after a short delay to ensure all data is loaded
    this.$nextTick(() => {
      setTimeout(() => {
        this.isInitialized = true
        this.watchForChanges()
      }, 100)
    })
  },
  methods: {
    watchForChanges() {
      this.$watch('settings', () => {
        if (this.isInitialized) {
          this.hasSettingsChanges = true
        }
      }, { deep: true })
      
      this.$watch('activeTimeDays', () => {
        if (this.isInitialized) {
          this.hasActiveTimeChanges = true
        }
      }, { deep: true })
    },
    formatNumber(num) {
      if (typeof num !== 'number') {
        return num;
      }
      return Math.round(num * 100) / 100;
    },
    updateTimeDays(newDays) {
      this.$store.dispatch('paceDisruptorsSettings/setActiveTimeDays', newDays)
      this.hasActiveTimeChanges = true
    },
    addNewActiveTime(alwaysOn) {
      const newTime = {
        startTime: alwaysOn ? "00:00" : "06:00",
        endTime: alwaysOn ? "23:59" : "18:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      };
      const updatedTimes = [...this.activeTimeDays, newTime]
      this.$store.dispatch('paceDisruptorsSettings/setActiveTimeDays', updatedTimes)
      this.hasActiveTimeChanges = true
    },
    setupMobileScrolling() {
      if (window.innerWidth <= 768) {
        document.body.style.overflow = 'auto'
        document.documentElement.style.overflow = 'auto'
      }

      window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
          document.body.style.overflow = 'auto'
          document.documentElement.style.overflow = 'auto'
        }
      })
    },
    toggleSetting(key) {
      this.$store.dispatch('paceDisruptorsSettings/updateSetting', {
        key,
        value: !this.settings[key]
      })
      this.hasSettingsChanges = true

      // Force re-render of toggle text
      this.$forceUpdate()
    },

    updateField(key, value) {
      this.updateSetting({
          key: key,
          value: Number(value)
        })
      this.hasSettingsChanges = true
    },

    incrementValue(key) {
      const maxValues = {
        paceThreshold: 30,
        positionThreshold: 30,
        starterGapThreshold: 30
      }

      if (this.settings[key] < maxValues[key]) {
        this.updateSetting({
          key: key,
          value: this.settings[key] + 1
        })
        this.hasSettingsChanges = true
      }
    },
    decrementValue(key) {
      if (this.settings[key] > 1) {
        this.updateSetting({
          key: key,
          value: this.settings[key] - 1
        })
        this.hasSettingsChanges = true
      }
    },
    ...mapActions({
      fetchSettings: 'paceDisruptorsSettings/loadSettings',
      updateSetting: 'paceDisruptorsSettings/updateSetting',
      saveSettingsToStore: 'paceDisruptorsSettings/saveSettings',
      saveActiveTimeToStore: 'paceDisruptorsSettings/saveActiveTime'
    }),
    loadSettings() {
      this.fetchSettings()
    },
    saveSettings() {
      // Clear any existing toasts first
      this.$vToastify.removeToast()

      if (this.settings.paceThreshold < 1 || this.settings.positionThreshold < 1 || this.settings.starterGapThreshold < 1) {
        this.$vToastify.warning('Threshold values must be at least 1')
        return
      }

      if (this.settings.paceThreshold > 30 || this.settings.positionThreshold > 30 || this.settings.starterGapThreshold > 30) {
        this.$vToastify.warning('Threshold values cannot exceed 30')
        return
      }

      this.saveSettingsToStore()
        .then(response => {
          if (response.success) {
            this.$vToastify.success('Settings saved successfully')
            this.hasSettingsChanges = false
          } else {
            this.$vToastify.error('Failed to save settings')
          }
        })
        .catch(error => {
          this.$vToastify.error('An error occurred while saving settings')
        })
    },

    saveActiveTime() {
      // Clear any existing toasts first
      this.$vToastify.removeToast()

      this.saveActiveTimeToStore().then(response => {
        if (response.success) {
          this.$vToastify.success('Active time settings saved successfully')
          this.hasActiveTimeChanges = false
        } else {
          this.$vToastify.warning(response.error || 'Failed to save active time settings')
        }
      }).catch(error => {
        this.$vToastify.error('An error occurred while saving active time settings')
      })
    }
  }
}
</script>

<style scoped>
.settings-container {
  padding: 0px;
  background-color: rgb(55, 55, 55);
  color: #FFFFFF;
  max-height: 65vh;
}

@media (max-width: 1200px) {
  body, html {
    overflow-y: auto !important;
    height: auto !important;
    position: static !important;
  }

  .settings-container {
    height: auto;
    overflow-y: visible;
    min-height: 100%;
    position: relative;
    overflow-x: hidden;
  }

  #pace-disruptors-settings {
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }
}

.settings-layout {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  overflow-y: auto;
}

.settings-column {
  flex: 1;
  min-width: 300px;
  background-color: #1A1A1A;
  padding: 20px;
  border-radius: 8px;
}

@media (max-width: 1200px) {
  .settings-layout {
    flex-direction: column;
  }

  .settings-column {
    width: 100%;
    min-width: 100%;
    overflow-y: visible;
    height: 70vh;
  }

  .settings-column.settings-right {
    margin-top: 20px;
  }

  .settings-group {
    overflow-y: visible;
  }
}

.settings-left {
  flex-basis: 25%;
}

.settings-right {
  flex-basis: 55%;
}

.section-title {
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 20px;
  font-weight: 700;
}

.settings-group {
  background: #353535;
  border-radius: 8px;
  padding: 15px 15px;
  margin-bottom: 20px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #3F3F3F;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
  display: flex;
  flex-direction: column;
}

.setting-label span {
  font-size: 14px;
  font-weight: 500;
}

.setting-label small {
  font-size: 12px;
  color: #ADADAD;
  margin-top: 4px;
}

.setting-control {
  display: flex;
  flex-shrink: 0;
  align-items: center;
}

.number-display {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 200px;
  border-radius: 4px;
  padding: 5px 8px;
}

.number-circle {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #3F3E3E;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #FFFFFF;
  border: 1px solid #555555;
  transition: all 0.2s ease;
}

.number-circle:hover {
  background-color: #555555;
}

.number-circle i {
  font-size: 12px;
  font-weight: bold;
}

.number-value {
  font-size: 16px;
  font-weight: 500;
  color: #FFFFFF;
  width: 80px;
  border: none;
  outline: none;
  text-align: center;
  padding: 5px 15px;
  border-radius: 5px;
  margin: 0 10px;
  background-color: #3f3e3e;
}

.save-btn-container {
  justify-content: flex-end;
  padding: 15px 15px 0 0;
  display: flex;
}

.bottom-save-btn {
  margin-top: 20px;
  padding: 15px;
  border-top: 1px solid #3F3F3F;
}

.save-btn {
  background-color: #89BF40;
  border-color: #89BF40;
  min-width: 100px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.save-btn:hover,
.save-btn:focus {
  background-color: #7aad37;
  border-color: #7aad37;
  transform: none;
}

.save-btn:disabled,
.save-btn.is-disabled {
  background-color: #6d6d6d !important;
  border-color: #6d6d6d !important;
  color: #ffffff !important;
  cursor: not-allowed !important;
  opacity: 0.6;
}

.save-btn:disabled:hover,
.save-btn.is-disabled:hover {
  background-color: #6d6d6d !important;
  border-color: #6d6d6d !important;
  transform: none !important;
}

.time-days-header {
  display: flex;
  align-items: center;
  color: #FFFFFF;
  font-weight: 500;
  margin-bottom: 15px;
  border-bottom: 1px solid #3F3F3F;
  padding: 0 15px 10px 15px;
}

.time-on-label, .days-on-label {
  font-size: 14px;
  padding: 0 5px;
}

.time-label-width {
  width: 60px;
  box-sizing: border-box;
  padding-left: 0;
  margin-left: 0;
}

.setting-label, .time-on-label {
  padding-left: 0;
}

.always-on-container {
display: flex;
align-items: center;
gap: 10px;
color: #FFFFFF;
padding-right: 5px;
}

.always-on-switch {
margin-left: 5px;
}

.time-days-row {
  padding: 10px 0;
  margin-left: 0;
  padding-left: 0;
}

.time-days-content {
  width: 100%;
  background-color: #222222;
  border-radius: 4px;
  padding: 8px 15px;
  margin-bottom: 10px;
}

.time-days-row-flex {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  flex-wrap: nowrap;
  justify-content: space-between;
}

@media (max-width: 576px) {
  .time-days-row-flex {
    flex-direction: row;
    align-items: center;
    overflow-x: auto;
  }

  .days-section {
    margin-left: auto;
    width: auto;
    overflow-x: auto;
  }
}

.days-section {
  display: flex;
  align-items: center;
  margin-left: auto;
  flex-wrap: nowrap;
  overflow-x: auto;
  padding-right: 0;
}

.time-row {
  display: flex;
  align-items: center;
  margin-bottom: 0;
  padding: 0;
  margin-left: 0;
  flex-shrink: 0;
}

.time-picker {
  width: 50px;
  margin-left: 0;
  padding-left: 0;
}

.setting-item.time-days-row {
  padding-left: 0;
}

:deep(.vue__time-picker input.display-time) {
  width: 50px;
  font-size: 12px;
  padding: 4px 4px;
  text-align: center;
}

:deep(.vue__time-picker input.display-time) {
  outline: none !important;
}

:deep(.vue__time-picker) {
  margin-left: 0;
  padding-left: 0;
}

.time-separator {
  margin: 0 8px;
  color: #FFFFFF;
}

.time-add-btn, .time-delete-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-left: 10px;
  margin-right: 10px;
  font-size: 18px;
  flex-shrink: 0;
}

.time-add-btn {
  color: #FFFFFF;
}

.time-delete-btn {
  color: #FFFFFF;
}

.time-add-btn:hover {
  background-color: #7aad37;
}

.time-delete-btn:hover {
  background-color: #555555;
}

.save-time-btn-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
}

.save-time-btn {
  background-color: #89BF40;
  border-color: #89BF40;
  padding: 8px 20px;
}

.save-icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  vertical-align: middle;
}

.switch-align-goal {
  width: 120px;
}

.bordered {
  border: 1px solid #89bf40 !important;
}


.save-time-btn-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
}

.save-time-btn {
  background-color: #89BF40;
  border-color: #89BF40;
  padding: 8px 20px;
}

.save-icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  vertical-align: middle;
}

.save-time-btn-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
}

.save-time-btn {
  background-color: #89BF40;
  border-color: #89BF40;
}

.active-days {
  width: 100%;
  overflow-x: auto;
}

:deep(.vue__time-picker input.display-time) {
  background-color: #4A4A4A;
  border-color: #4A4A4A;
  color: #ffffff;
  height: 36px;
  font-size: 14px;
}

:deep(.vue__time-picker .dropdown) {
  background-color: #2C2C2C;
  border-color: #4A4A4A;
}

:deep(.vue__time-picker .dropdown ul li:not([disabled]):hover) {
  background-color: #89BF40;
}

:deep(.vue__time-picker .dropdown .select-list) {
  color: #ffffff;
}

:deep(.vue__time-picker .dropdown .select-list ul li:not([disabled]).active) {
  background-color: #89BF40;
  color: #ffffff;
}

/* Switch styling */
/* Switch styling */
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
  top: -1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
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
  width: 50px;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee-on {
  position: relative;
  font-size: 10px;
  padding: 4px 27px 4px 4px;
  color: #fff;
}

.switch-button-tee-off {
  position: relative;
  font-size: 10px;
  padding: 4px 4px 4px 27px;
  color: #fff;
}

/* Override Element UI styles */
:deep(.el-input-number) {
  width: 100%;
}

:deep(.el-input-number .el-input__inner) {
  background-color: #3F3F3F;
  border-color: #4A4A4A;
  color: #ffffff;
}

:deep(.el-time-select .el-input__inner) {
  background-color: #3F3F3F;
  border-color: #4A4A4A;
  color: #ffffff;
}
</style>
