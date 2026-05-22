<template>
  <div class="shotgun-filters">
    <!-- Start Time STARTS -->
    <b-row class="gx-3 flex-nowrap-shotgun w-100 d-flex flex-wrap" style="gap: 15px 0;">
      <b-col xs="12" sm="6" md="6" lg="6" xl="3" class="replace-shotgun">
        <div class="card card-bg mt-2 shotgun">
          <div class="card-header text-white" style="margin-left: -7px">Start Time</div>
          <div class="card-body-shotgun">
            <div class="">
              <div class="shotgun-dropdown">
                <div class="dropdown position-drop-shotgun">
                  <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                    <div class="goal-module-container">
                      <div class="goal-module-main" @click="openCounterDialog">
                        <el-row :gutter="10" class="goaltime-time d-flex justify-content-between">
                          <div class="grid-content bg-purple" id="goalTime"
                            :class="[goalTimeRequired ? ' goal_time_required' : '']">
                            <div class="goal-initial-control">
                              <span>{{ displayedHours }}</span>
                              <p>Hour</p>
                            </div>
                          </div>
                          <span style="color: white; font-weight: bold; font-size: 40px">:</span>
                          <div class="grid-content bg-purple" id="goalTime"
                            :class="[goalTimeRequired ? ' goal_time_required' : '']">
                            <div class="control-start-time"></div>
                            <div class="goal-initial-control">
                              <span>{{ displayedMinutes }}</span>
                              <p>Minutes</p>
                            </div>
                          </div>
                        </el-row>
                      </div>
                      <el-tooltip class="item" effect="dark" :content=" isDisabled ? 'Please be sure to add at least one Tag/Device' : ''" placement="top">
                        <el-button class="goaltime-save w-100" :loading="isLoading"
                          :style="{ ...buttonStyle.style, backgroundColor: isDisabled ? '#4A4A4A !important' : buttonStyle.style.backgroundColor }"
                          :disabled="isDisabled" @click="handleShotgun()">
                          {{ buttonStyle.text }}
                        </el-button>
                      </el-tooltip>
                    </div>
                  </el-col>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Shotgun Counter -->
        <el-dialog :visible.sync="counterDialogVisible" append-to-body class="inner_dialog counter-dialog">
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="6">
            <div class="goal-counter-main bar-main"></div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="6" class="move-left-col">
            <div class="shotgun-counter">
              <div class="goaltime-name-left">
                <p>Start Time Counter</p>
              </div>
              <el-row class="increment-decrement">
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                  <div class="grid-content bg-purple counter-block">
                    <div class="goal-add-number" @click="incrementHours">
                      <img src="~@/assests/icons/plus.svg" alt="" />
                    </div>
                    <div class="goal-number-control" :class="{ focused: isInputFocused }">
                      <input type="text" v-model="currentHours" min="0" max="23" maxlength="2" class="styled-input"
                        @input="validateHours" @focus="isInputFocused = true" @blur="isInputFocused = false" />
                      <p>Hours</p>
                    </div>
                    <div class="goal-minus-number" @click="decrementHours">
                      <img src="~@/assests/icons/minus.svg" alt="" />
                    </div>
                  </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
                  <div class="grid-content bg-purple">
                    <div class="goal-add-number" @click="incrementMinutes">
                      <img src="~@/assests/icons/plus.svg" alt="" />
                    </div>
                    <div class="goal-number-control-minute" :class="{ focused: isInputFocusedMin }">
                      <input type="text" v-model="currentMinutes" min="0" max="59" maxlength="2" class="styled-input"
                        @input="validateMinutes" @focus="isInputFocusedMin = true" @blur="isInputFocusedMin = false" />
                      <p>Minute</p>
                    </div>
                    <div class="goal-minus-number" @click="decrementMinutes">
                      <img src="~@/assests/icons/minus.svg" alt="" />
                    </div>
                  </div>
                </el-col>
              </el-row>
            </div>
          </el-col>
        </el-dialog>

        <!-- Shotgun Counter Ends-->
      </b-col>

      <!-- Start Time ENDS -->
      <!-- SHOTGUN TYPE STARTS -->
      <b-col xs="12" sm="6" md="6" lg="6" xl="3" class="replace-shotgun">
        <div class="card card-bg mb-3 mt-2 shotgun first-shotgun" style="height: 116px !important; width: 235px">
          <div class="card-header text-white">Shotgun Type</div>
          <div class="card-shotgun">
            <div class="">
              <p class="card-sub-title">How many holes are being played?</p>
              <div class="shotgun-dropdown mt-4">
                <div class="dropdown position-drop-shotgun" ref="shotgunSelect">
                  <b-dropdown id="dropdown-2" class="drop-down-shotgun" v-model="selectedShotgunType"
                    :text="selectedShotgunType ? selectedShotgunType + ' Holes' : 'Select'" @change="updateShotgunType">
                    <b-dropdown-item v-for="item in shotgunTypeOptions" :key="item.value"
                      :selected="selectedShotgunType === item.value" @click="updateShotgunType(item.value)">
                      {{ item.label }}
                    </b-dropdown-item>
                  </b-dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </b-col>
      <!-- SHOTGUN TYPE ENDS -->

      <!-- STARTING HOLE STARTS -->
      <b-col xs="12" sm="6" md="6" lg="6" xl="3" class="replace-shotgun" v-show="this.startingHoleOptions">
        <div class="card card-bg mb-3 mt-2 shotgun second-shotgun" style="height: 116px !important; width: 235px">
          <div class="card-header text-white">Starting Hole</div>
          <div class="card-shotgun">
            <div class="">
              <p class="card-sub-title" style="line-height: 0px">What is the first hole being played?</p>
              <p class="card-sub-title" style="line-height: 0px; margin-bottom: 10px"> If unsure, leave as 1st</p>
              <div class="shotgun-dropdown">
                <div class="dropdown position-drop-shotgun">
                  <b-dropdown id="dropdown-3" class="drop-down-shotgun" v-model="startingHoleValue"
                    :text="startingHoleValue ? startingHoleValue.name : 'Select'">
                    <b-dropdown-item v-for="item in startingHoleOptions" :key="item.name"
                      :selected="startingHoleValue === item.name" @click="updateShotgunSection(item)">
                      {{ item.name }}
                    </b-dropdown-item>
                  </b-dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </b-col>
      <!-- STARTING HOLE ENDS -->

      <!-- LAST 9 STARTS -->
      <b-col xs="12" sm="6" md="6" lg="6" xl="3" class="replace-shotgun">
        <div class="card card-bg mb-3 mt-2 shotgun third-shotgun" style="height: 116px !important; width: 235px">
          <div class="card-header text-white">Last 9</div>
          <div class="card-shotgun">
            <div class="">
              <p class="card-sub-title" style="line-height: 0px">What is the last 9 being played?</p>
              <p class="card-sub-title" style="line-height: 0px; margin-bottom: 10px">If unsure, leave as 10th - 18th.
              </p>
              <div class="shotgun-dropdown">
                <div class="dropdown position-drop-shotgun">
                  <b-dropdown id="dropdown-4" class="drop-down-shotgun" v-model="lastNineValue"
                    :text="lastNineValue ? lastNineValue.name : 'Select'">
                    <b-dropdown-item v-for="item in lastNineOptions" :key="item.name"
                      :selected="lastNineValue.name === item.name" @click="updateLastNineValue(item)">
                      {{ item.name }}
                    </b-dropdown-item>
                  </b-dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </b-col>
      <!-- LAST 9 ENDS -->

      <!-- Goal Time STARTS -->
      <b-col xs="12" sm="6" md="6" lg="6" xl="3" class="replace-shotgun">
        <div class="card card-bg mb-3 mt-2 shotgun last-shotgun" style="height: 116px !important; width: 235px">
          <div class="card-header text-white">Goal Time</div>
          <div class="counter-shotgun" @click="openGoalCounterDialog = true">
            <el-row :gutter="10" class="goaltime-time d-flex">
              <div class="grid-content bg-purple" id="goalTime">
                <div class="goal-initial-control">
                  <span>{{ goalTime.hours.toString().padStart(2, '0') }}</span>
                  <p>Hours</p>
                </div>
              </div>

              <div class="grid-content bg-purple" id="goalTime">
                <div class="control-start-time"></div>
                <div class="goal-initial-control">
                  <span>{{ goalTime.minutes.toString().padStart(2, '0') }}</span>
                  <p>Minutes</p>
                </div>
              </div>
            </el-row>
          </div>
        </div>
      </b-col>
      <!-- Goal Time ENDS -->

      <!-- Goal Time Counter -->
      <el-dialog :visible.sync="openGoalCounterDialog" append-to-body class="inner_dialog goal-counter-dialog">
        <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="6">
          <div class="goal-counter-main bar-main"></div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="6" class="move-left-col">
          <div class="goal-module-main-counter bar-main-counter">
            <div class="goaltime-name-left">
              <p>goal Time</p>
            </div>
            <el-row class="increment-decrement">
              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <div class="grid-content bg-purple counter-block">
                  <div class="goal-add-number" @click="incrementGoalHours">
                    <img src="~@/assests/icons/plus.svg" alt="" />
                  </div>
                  <div class="goal-number-control" :class="{ focused: isGoalInputFocused }">
                    <input type="text" v-model="goalTime.hours" min="0" max="23" maxlength="2" class="styled-input"
                      @focus="isGoalInputFocused = true" @blur="isGoalInputFocused = false"
                      @keypress="handleHoursInput" />
                    <p>Hours</p>
                  </div>
                  <div class="goal-minus-number" @click="decrementGoalHours">
                    <img src="~@/assests/icons/minus.svg" alt="" />
                  </div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
                <div class="grid-content bg-purple">
                  <div class="goal-add-number" @click="incrementGoalMinutes">
                    <img src="~@/assests/icons/plus.svg" alt="" />
                  </div>
                  <div class="goal-number-control-minute" :class="{ focused: isGoalInputFocusedMin }">
                    <input type="text" v-model="goalTime.minutes" min="0" max="59" class="styled-input"
                      @focus="isGoalInputFocusedMin = true" @blur="isGoalInputFocusedMin = false"
                      @input="handleMinutesInput" />
                    <p>Minute</p>
                  </div>
                  <div class="goal-minus-number" @click="decrementGoalMinutes">
                    <img src="~@/assests/icons/minus.svg" alt="" />
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </el-col>
      </el-dialog>
      <!-- Goal Time Counter Ends-->

      <!-- Display -->
      <b-col v-if="false" md="12" lg="4" xl="2" sm="12" class="col-items-tee-caddie">
        <div class="card text-white card-bg my-2" style="height: 116px !important;">
          <div class="card-header mt-1">Display</div>
          <div class="card-body">
            <div class="justify-content-between d-flex card-subhead">
              <!-- <h6 class="card-title"></h6> -->
              <!-- Auto Assign -->
            </div>

            <div>
              <b-container fluid>
                <b-row class="justify-content-between mt-1 mb-3">
                  <b-col md="12" lg="6" xs="12" xl="6" sm="12" cols="12" class="p-0">
                    <div class="d-flex align-items-center border-caddie caddie-switch-width">
                      <b-col md="6" lg="6" xs="6" xl="6" sm="6" class="">
                        <div class="caddie-card-title">
                          <p class="p-0 m-0">Caddies</p>
                          <span> Show/Hide</span>
                        </div>
                      </b-col>
                      <b-col md="6" xs="6" lg="6" xl="6" sm="6" class="switch-caddie-end">
                        <!-- Caddie Assign -->
                        <label class="switch">
                          <input id="checkbox" type="checkbox" v-model="isCaddieVisible"
                            @change="handleCaddieSwitchChange" />
                          <!-- <input id="checkbox" type="checkbox" v-model="isCaddieVisible"/> -->
                          <span class="slider round text-center">
                            <span class="switch-button-tee-on">On</span>
                            <span class="switch-button-tee-off">Off</span>
                          </span>
                        </label>
                        <!-- ./Caddie Assign -->
                      </b-col>
                    </div>
                  </b-col>
                  <b-col md="12" lg="6" xl="6" sm="12" xs="12" class="p-0">
                    <div class="d-flex align-items-center caddie-switch-width">
                      <b-col md="6" xs="6" lg="7" xl="7" sm="6" class="">
                        <div class="caddie-card-title">
                          <p class="p-0 m-0">Custom Fields</p>
                          <span> Show/Hide</span>
                        </div>
                      </b-col>
                      <b-col md="6" lg="5" xl="5" xs="6" sm="6" class="switch-caddie-end">
                        <!-- Caddie Assign -->
                        <label class="switch">
                          <input id="checkbox" type="checkbox" v-model="isCustomVisible"
                            @change="handleCustomFieldSwitchChange" />

                          <span class="slider round text-center">
                            <span class="switch-button-tee-on">On</span>
                            <span class="switch-button-tee-off">Off</span>
                          </span>
                        </label>

                        <!-- ./Caddie Assign -->
                      </b-col>
                    </div>
                  </b-col>
                </b-row>
              </b-container>
            </div>
            <!-- End Sync Teetimes -->
          </div>
        </div>
      </b-col>
      <!-- Display ENDS  -->
    </b-row>
  </div>
</template>
<script>
import { ref } from 'vue'
import { mapGetters } from 'vuex'

export default {
  components: {},
  props: {
    shotgunDateData: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      timeChanged: false,
      currentHours: 0,
      currentMinutes: 0,
      selectedShotgunType: '18',
      counterDialogVisible: false,
      openGoalCounterDialog: false,
      isInputFocused: false,
      isInputFocusedMin: false,
      isGoalInputFocused: false,
      isGoalInputFocusedMin: false,
      initialTime: null,
      goalTimeRequired: ref(''),
      time: {
        minutes: this.currentMinutes,
        hours: this.currentHours,
      },
      goalTime: {
        minutes: '',
        hours: '',
      },
      shotgunTypeOptions: [
        {
          value: '18',
          label: '18 Holes',
        },
        {
          value: '9',
          label: '9 Holes',
        },
      ],
      startingHoleValue: '',
      startingHoleOptions: [],
      lastNineValue: {
        name: 'Select',
        sections: null,
      },
      lastNineOptions: [],
    }
  },
  watch: {
    selectedTime(newVal) {
      this.$store.commit('shotgun/setSelectedTime', newVal)
    },
    selectedGoalTime(newGoalTime) {
      if (this.openGoalCounterDialog) {
        this.$store.commit('shotgun/setGoalTime', newGoalTime)
      }
    },
  },
  mounted() {
    this.shotgunSetup()
    this.$store.commit('shotgun/addLastNine', this.lastNineValue.sections)
    this.$store.commit('shotgun/addShotgunType', this.selectedShotgunType)
    this.$store.commit('shotgun/addStartSection', this.startingHoleValue)
    this.$store.commit('shotgun/setGoalTime', this.goalTime.hours + ':' + this.goalTime.minutes)
    this.$store.commit('shotgun/setSelectedTime', this.currentHours + ':' + this.currentMinutes)
  },
  created() {
    this.initialTime = this.getCurrentTime()
    this.updateCurrentTime()
    const defaultTime = new Date()
    const formattedDefaultTime = `${defaultTime.getHours()}:${defaultTime.getMinutes()}`
    this.selectedTime = formattedDefaultTime
  },
  computed: {
    ...mapGetters('teetimes', ['getSelectedDate', 'getTodaysDate']),
    ...mapGetters('shotgun', ['isLoading', 'getDisplayedData', 'getShotgunType', 'hasTags', 'getSelectedTime']),
    displayedHours() {
      if (this.timeChanged) {
        return this.currentHours.toString().padStart(2, '0')
      }
      return this.initialTime.hours
    },
    displayedMinutes() {
      if (this.timeChanged) {
        return this.currentMinutes.toString().padStart(2, '0')
      }
      return this.initialTime.minutes
    },
    selectedTimeInMinutes() {
      return parseInt(this.displayedHours) * 60 + parseInt(this.displayedMinutes)
    },
    selectedGoalTime() {
      return `${this.goalTime.hours.toString().padStart(2, '0')}:${this.goalTime.minutes.toString().padStart(2, '0')}`
    },
    isRetroShotgun() {
      const currentTimeInMinutes = this.getCurrentTimeInMinutes()
      return this.isSameDay && this.selectedTimeInMinutes < currentTimeInMinutes
    },
    isSameDay() {
      const selectedDate = this.getSelectedDate.date
      const todaysDate = this.getTodaysDate.date
      return selectedDate == todaysDate
    },
    isPreviousDay() {
      const selectedDate = this.getSelectedDate.date
      const todaysDate = this.getTodaysDate.date
      return selectedDate < todaysDate
    },
    buttonStyle() {
      if (this.isSameDay) {
        if (this.isRetroShotgun) {
          if (!this.hasTags) {
            return {
              text: 'Pull Cart Locations',
              style: {
                backgroundColor: '#ff9933 !important', // Orange
              },
            }
          } else {
            return {
              text: 'Retroactively Start Shotgun',
              style: {
                backgroundColor: '#89bf40 !important', // Green
              },
            }
          }
        }
      }
      return {
        text: 'Schedule Shotgun',
        style: {
          backgroundColor: '#89bf40 !important', // Green
        },
      }
    },
    selectedTime() {
      return `${this.currentHours.toString().padStart(2, '0')}:${this.currentMinutes.toString().padStart(2, '0')}`
    },
    isDisabled() {
      return (this.isPreviousDay && !this.isRetroShotgun) || (!this.isRetroShotgun && !this.hasTags)
    },
    shotgunTypeOptions() {
      return [
        { value: '18', label: '18 Holes' },
        { value: '9', label: '9 Holes' },
      ]
    },
  },
  methods: {
    async handleShotgun() {
      this.$store.commit('shotgun/setLoading')
      if (this.isRetroShotgun && !this.hasTags) {
        this.$store.dispatch('shotgun/pullCartLocations')
      } else {
        const success = await this.$store.dispatch('shotgun/createShotgun', this.getSelectedDate)
        if (success) {
          this.updateCurrentTime()
          this.$vToastify.success('Shotgun created')
        }
      }
    },
    async shotgunSetup() {
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/setup`)
        this.lastNineOptions = res.lastNines
        console.log("res shotgun", res)

        // Set Last Nine value to first record of Last Nine Options
        this.lastNineValue.name = this.lastNineOptions[0].name
        this.lastNineValue.sections = this.lastNineOptions[0].sections
        this.startingHoleOptions = res.startSections
        console.log("res shotgun section", this.startingHoleOptions)

        this.goalTime = res.goalTime

        this.$store.commit(
          'shotgun/addStartSection',
          res.startSections && res.startSections.length
            ? res.startSections[0].number
            : res.lastNines.at(-1).sections[0]
        )
        this.$store.commit('shotgun/addLastNine', this.lastNineValue.sections)
        this.$store.commit('shotgun/setGoalTime', `${res.goalTime.hours}:${res.goalTime.minutes}`)
      } catch (err) { }
    },
    updateShotgunType() {
      this.$emit('shotgunTypeSelected', this.selectedShotgunType)
    },
    getCurrentTimeInMinutes() {
      const now = new Date()
      return now.getHours() * 60 + now.getMinutes()
    },

    // -------------------- UPDATE LAST9 IN STORE --------------------
    updateLastNineValue(item) {
      this.lastNineValue = item
      this.$store.commit('shotgun/addLastNine', this.lastNineValue.sections)
    },
    updateShotgunType(item) {
      this.selectedShotgunType = item
      this.$store.commit('shotgun/addShotgunType', this.selectedShotgunType)
    },
    updateShotgunSection(item) {
      this.startingHoleValue = item
      this.$store.commit('shotgun/addStartSection', this.startingHoleValue)
    },
    getCurrentTime() {
      const now = new Date()
      return {
        hours: now.getHours().toString().padStart(2, '0'),
        minutes: now.getMinutes().toString().padStart(2, '0'),
      }
    },
    updateCurrentTime() {
      if (!this.timeChanged) {
        const now = new Date()
        this.currentHours = now.getHours().toString().padStart(2, '0')
        this.currentMinutes = now.getMinutes().toString().padStart(2, '0')
      }
    },
    openCounterDialog() {
      this.counterDialogVisible = true
      this.timeChanged = true
    },
    //--------------- START TIME COUNTER CONTROLS --------------------
    //--------------- VALIDATE COUNTER INPUT --------------------
    validateHours() {
      let hours = parseInt(this.currentHours)
      if (isNaN(hours)) {
        this.currentHours = ''
      } else {
        hours = Math.max(0, Math.min(23, hours))
        this.currentHours = hours.toString()
      }
    },
    validateMinutes() {
      let minutes = parseInt(this.currentMinutes)
      if (isNaN(minutes)) {
        this.currentMinutes = ''
      } else {
        minutes = Math.max(0, Math.min(59, minutes))
        this.currentMinutes = minutes.toString()
      }
    },
    //--------------DISABLE GOALTIME ALERT----------------
    setGoalTimeValidation() {
      this.goalTimeRequired = false
    },
    //--------------- INCREMENT HOURS --------------------
    incrementHours() {
      this.timeChanged = true
      if (this.currentHours < 23) {
        this.currentHours++
      } else {
        this.currentHours = 0
      }
      this.currentHours = this.currentHours.toString().padStart(2, '0')
      this.setGoalTimeValidation()
    },
    //--------------- DECREMENT HOURS --------------------
    decrementHours() {
      this.timeChanged = true
      if (this.currentHours > 0) {
        this.currentHours--
      } else {
        this.currentHours = 0
      }
      this.currentHours = this.currentHours.toString().padStart(2, '0')
      this.setGoalTimeValidation()
    },
    //--------------- INCREMENT MINS --------------------
    incrementMinutes() {
      this.timeChanged = true
      if (this.currentMinutes < 59) {
        this.currentMinutes++
      } else {
        this.currentMinutes = 0
      }
      this.currentMinutes = this.currentMinutes.toString().padStart(2, '0')
    },
    //--------------- DECREMENT MINS --------------------
    decrementMinutes() {
      this.timeChanged = true
      if (this.currentMinutes > 0) {
        this.currentMinutes--
      } else {
        this.currentMinutes = 59
      }
      this.currentMinutes = this.currentMinutes.toString().padStart(2, '0')
    },
    //---------------GOALTIME VALIDATION-------------------
    validateGoalTime() {
      let validate
      if (this.newGoalTime.goalTime == '' || this.newGoalTime.goalTime == '00:00') {
        this.goalTimeRequired = true
        validate = false
      }
      if (this.newGoalTime.name == '') {
        this.goalNameRequired = true
        document.getElementById('goalTimeName').focus()
        validate = false
      } else {
        validate = true
      }
      return validate
    },
    //--------------DISABLE GOALTIME ALERT----------------
    setGoalTimeValidation() {
      this.goalTimeRequired = false
    },
    //---------------- GOAL TIME COUNTER CONTROLS --------------------
    //---------------- INPUT LIMITS CONTROLLER --------------------
    handleHoursInput(event) {
      const input = this.goalTime.hours.replace(/[^0-9]/g, '')
      const hours = parseInt(input, 10)

      // Allow numeric characters (0-9) and backspace
      if (!/^\d+$/.test(event.key) && event.key !== 'Backspace') {
        event.preventDefault()
      }

      if (isNaN(hours) || hours < 0) {
        this.goalTime.hours = ''
      } else if (hours === 0) {
        this.goalTime.hours = '0'
      } else if (hours < 10) {
        this.goalTime.hours = hours.toString().replace(/^0+/, '')
      } else if (hours > 23) {
        this.goalTime.hours = '23'
      }

      this.goalTime.hours = this.goalTime.hours.slice(0, 2)
    },
    handleMinutesInput(event) {
      const charCode = event.charCode
      // Allow numeric characters (0-9) and backspace (charCode 8)
      if ((charCode < 48 || charCode > 57) && charCode !== 8) {
        event.preventDefault()
      }
      const input = this.goalTime.minutes.replace(/[^0-9]/g, '')
      const minutes = parseInt(input, 10)
      if (isNaN(minutes) || minutes < 0) {
        this.goalTime.minutes = ''
      } else if (minutes === 0) {
        this.goalTime.minutes = '0'
      } else if (minutes < 10) {
        this.goalTime.minutes = minutes.toString().replace(/^0+/, '')
      } else if (minutes >= 60) {
        this.goalTime.minutes = '59'
      } else {
        this.goalTime.minutes = minutes.toString().slice(0, 2)
      }
    },

    //--------------- INCREMENT GOAL HOURS --------------------
    incrementGoalHours() {
      if (this.goalTime.hours < 23) {
        this.goalTime.hours++
      } else if (this.goalTime.hours == 23) {
        this.goalTime.hours = 0
      }
      this.goalTime.hours = this.goalTime.hours.toString().padStart(2, '0')
      this.initialHours = this.goalTime.hours
    },
    //--------------- DECREMENT GOAL HOURS --------------------
    decrementGoalHours() {
      if (this.goalTime.hours > 0) {
        this.goalTime.hours--
      } else if (this.goalTime.hours == 0) {
        this.goalTime.hours = 23
      }
      this.goalTime.hours = this.goalTime.hours.toString().padStart(2, '0')
      this.initialHours = this.goalTime.hours
    },
    //--------------- INCREMENT GOAL MINS --------------------
    incrementGoalMinutes() {
      if (this.goalTime.minutes < 59) {
        this.goalTime.minutes++
      } else if (this.goalTime.minutes == 59) {
        this.goalTime.minutes = 0
      }
      this.goalTime.minutes = this.goalTime.minutes.toString().padStart(2, '0')
      this.initialMinutes = this.goalTime.minutes
    },
    //--------------- DECREMENT GOAL MINS --------------------
    decrementGoalMinutes() {
      if (this.goalTime.minutes > 0) {
        this.goalTime.minutes--
      } else if (this.goalTime.minutes == 0) {
        this.goalTime.minutes = 59
      }
      this.goalTime.minutes = this.goalTime.minutes.toString().padStart(2, '0')
      this.initialMinutes = this.goalTime.minutes
    },
  },
}
</script>

<style scoped>
.shotgun {
  height: auto !important;
  width: 235px;
  background: #222222 !important;
}

::v-deep .el-icon-time {
  display: none;
}

::v-deep .el-input--prefix .el-input__inner {
  padding: 0px !important;
  border-radius: 4px;
  background: #4a4a4a;
  text-align: center;
}

.el-date-editor {
  margin-right: 10px;
}

.position-drop-shotgun button {
  margin: 15px 9px;
  width: -webkit-fill-available !important;
}

.dialog-trigger-button {
  position: absolute;
  top: 0;
  /* Adjust this value to position the button as needed */
  right: 0;
  /* Adjust this value to position the button as needed */
  cursor: pointer;
  z-index: 1;
  /* Ensure it's on top of other elements */
}

.counter-shotgun {
  padding-left: 9px;
}

::v-deep .drop-down-shotgun {
  height: 36px !important;
  width: 100% !important;
  bottom: 0px !important;
  padding-right: 6px;
}

::v-deep .drop-down-shotgun .dropdown-menu {
  width: 98%;
  top: 7px !important;
}

::v-deep .switch-caddie-end .switch {
  right: 4px !important;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  right: 0px;
  height: 32px;
  color: #ffff;
  margin-left: 0px !important;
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

.switch-button-tee-on,
.switch-button-tee-off {
  position: relative !important;
  font-size: 12px !important;
  font-style: normal !important;
  font-weight: 400 !important;
  padding: 3px !important;
}

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(23px) !important;
  -ms-transform: translateX(23px) !important;
  transform: translateX(23px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 29px;
  width: 29px;
  left: 2px;
  bottom: 3.5px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 59px !important;
  height: 36px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee-on {
  top: 3px !important;
  left: -2px !important;
}

.switch-button-tee-off {
  top: 3px !important;
  left: 1px !important;
}

@media only screen and (min-width: 991px) and (max-width: 2500px) {
  .replace-shotgun {
    margin: 0px !important;
    padding: 0px !important;
  }
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
  .replace-shotgun {
    margin: 0px !important;
    padding: 10px !important;
  }
}

@media only screen and (min-width: 1750px) and (max-width: 1920px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(425px, 20px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }

  .replace-shotgun {
    width: 19% !important;
  }
}

@media only screen and (min-width: 1550px) and (max-width: 1750px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(425px, 20px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }

  .replace-shotgun {
    width: 19% !important;
  }
}

@media only screen and (min-width: 1350px) and (max-width: 1550px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(475px, 20px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }

  .replace-shotgun {
    width: 22% !important;
  }
}

@media only screen and (min-width: 1200px) and (max-width: 1350px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(-308px, 195px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }

  .replace-shotgun {
    width: 31% !important;
  }
}

@media only screen and (min-width: 990px) and (max-width: 1200px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(250px, 150px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }
}

@media only screen and (min-width: 750px) and (max-width: 990px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(145px, 145px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }
}

@media only screen and (min-width: 576px) and (max-width: 750px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(85px, 135px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }
}

@media only screen and (min-width: 360px) and (max-width: 576px) {
  ::v-deep .goal-module-main-counter.bar-main-counter {
    transform: translate3d(-128px, 20px, 0px);
    background: #222222;
    border-radius: 10px;
    width: 235px;
    height: 200px !important;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  }
}
</style>
