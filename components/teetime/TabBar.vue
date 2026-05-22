<template>
  <!-- Tab-Bar Start -->
  <div class="tabbar-class">
    <b-row class="padding-row-3">
      <div class="d-flex gap-4">
        <div class="calender-change">
          <Calender @dateChanged="dateChanged()" />
        </div>
        <!-- {{ getTeetimeSetupData }} -->
        <b-card no-body class="card-new new-1">

          <b-tabs pills card class="setup-tab" v-model="currentTab">
            <div v-for="(item, index) in getTeetimeSetupData.holes.filter(_ => _.name != 'Shotgun')" :key="`${index}0`">
              <template>
                <b-tab :title="cardTitle(item)" @click="filterByHole(item)">
                  <b-card-text>
                    <TeeTimeTable :isCustomVisible="isCustomVisible" :isCaddieVisible="isCaddieVisible" />
                  </b-card-text>
                  <div style="height: 30px !important"> </div>
                </b-tab>
              </template>
            </div>
            <template v-if="!updatedTeetimeSetup.shotguns.length">
              <div v-for="(item, index) in getTeetimeSetupData.shotguns" :key="`${index}1`">
                <template>
                  <b-tab :title="`Shotgun ${item}`" @click="filterByHole(item, true)"
                    :ref="`tab${item.replace(':', '')}`">
                    <b-card-text>
                      <TeeTimeTable v-if="renderShotgun" ref="shotgun" :shotgunTime="shotgunTime"
                        :isCustomVisible="isCustomVisible" :emittedHole="emittedHole" @shotgunDeleted="dateChanged"
                        @updateShotgunByTimeCaddies="filterByHole(item)" />
                    </b-card-text>
                    <div style="height: 30px !important"> </div>
                  </b-tab>
                </template>
              </div>
            </template>
            <template v-else>
              <div v-for="(item, index) in updatedTeetimeSetup.shotguns" :key="`${index}2`">
                <template>
                  <b-tab :title="cardTitle(item)" @click="filterByHole(item)">
                    <b-card-text>
                      <TeeTimeTable v-if="renderShotgun" ref="shotgun" :shotgunTime="shotgunTime"
                        :isCustomVisible="isCustomVisible" :isCaddieVisible="isCaddieVisible"
                        :emittedHole="emittedHole" />
                    </b-card-text>
                    <div style="height: 30px !important"> </div>
                  </b-tab>
                </template>
              </div>
            </template>

            <!-- Shotgun -->
            <template v-for="item in getTeetimeSetupData.holes.filter(_ => _.name == 'Shotgun')">
              <template>
                <b-tab :title="cardTitle(item)" @click="filterByHole(item)">
                  <b-card-text>
                    <TeeTimeTable :isCustomVisible="isCustomVisible" :isCaddieVisible="isCaddieVisible" />
                  </b-card-text>
                  <div style="height: 30px !important"> </div>
                </b-tab>
              </template>
            </template>
          </b-tabs>
        </b-card>
      </div>
    </b-row>
  </div>
  <!-- Tab-Bar Ends -->
</template>

<script>
import { reactive } from 'vue'
const TeeTimeTable = () => import('@/components/teetime/tables/TeeTimeTable.vue');
import Calender from '../teetime/Calender.vue'
import { mapGetters, mapState } from 'vuex'

export default {
  mounted() {
    this.$nextTick(() => {
      const firstTab = document.querySelector('a.nav-link');
      if (firstTab && !firstTab.classList.contains('active')) {
        firstTab.click();
      }
    });
  },
  created() { },
  beforeDestroy() { },

  props: {
    isCaddieVisible: Boolean,
    isCustomVisible: Boolean,
  },
  data() {
    return {
      currentTab: 0,
      renderShotgun: false,
      shotgunTime: null,
      dateSetup: '',
      isPreviousDate: true,
      shotgunData: null,
      switchedDate: null,
      teetimeSetup: {},
      modifiedShotguns: [],
      isHoleLoaded: false,
      testDate: reactive({
        date: '2022-11-24',
      }),
      setHole: reactive({
        hole: '',
      }),
      togglebtn: false,
      selectedData: reactive({
        date: '',
        hole: '',
      }),
      initialHole: null,
    }
  },
  computed: {
    ...mapState('shotgun', ['lastNine', 'selectedTime', 'shotgunType', 'goalTime', 'startSection', 'displayedData']),
    ...mapGetters('shotgun', ['getShotgunCreated']),
    ...mapGetters('teetimes', ['getSelectedDate', 'getTodaysDate', 'getTeeTimeByDateList', 'getSelectedHole', 'getTeetimeSetup']),
    shotgunCreated() {
      return this.getShotgunCreated
    },
    selectedDate() {
      return this.getSelectedDate
    },
    getTeetimeSetupData() {
      const teetimeSetup = this.getTeetimeSetup;
      return teetimeSetup && teetimeSetup.holes
        ? teetimeSetup
        : { holes: [], shotguns: [] }
    },
    updatedTeetimeSetup() {
      const teetimeSetup = this.teetimeSetup;
      if (!teetimeSetup || !teetimeSetup.holes) {
        return {
          holes: [],
          shotguns: [],
        };
      }
      const holesCopy = [...teetimeSetup.holes];
      const hasShotgun = holesCopy.includes('Shotgun');
      if (hasShotgun) {
        const shotgunIndex = holesCopy.indexOf('Shotgun');
        holesCopy.splice(shotgunIndex, 1);
      }
      const modifiedShotguns = hasShotgun ? [...teetimeSetup.shotguns, 'Shotgun'] : [];
      return {
        ...teetimeSetup,
        holes: holesCopy,
        shotguns: modifiedShotguns,
      };
    },
  },
  methods: {
    dateChanged() {
      this.currentTab = 0

      this.filterByHole(this.getTeetimeSetupData.holes[0])
    },
    switchToShotgunTab() {
      // Assuming you have a dynamicTabs array that contains information about each tab

      const shotgunTab = this.dynamicTabs.find(tab => tab.name === 'Shotgun');

      // Activate the "Shotgun" tab
      if (shotgunTab) {
        // Assuming you have a method to activate tabs (e.g., activateTab)
        this.activateTab(shotgunTab);
      }
    },
    // Example method to activate tabs (adjust based on your actual implementation)
    activateTab(tab) {
      // Assuming your dynamicTabs array has an active property
      this.$set(tab, 'active', true);
    },
    //----------CHECK DATE---------------
    resetDataTable() {
      this.$refs.shotgun[0].holeNumbers(true)
    },
    checkIfPreviousDate() {
      let date = new Date()
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const formattedDateString = `${year}-${month}-${day}`
      const selectedDate = this.selectedDate.date
      this.switchedDate = selectedDate
      const date1 = new Date(formattedDateString)
      const date2 = new Date(selectedDate)
      if (date1 > date2) {
        this.isPreviousDate = true
      } else {
        this.isPreviousDate = false
      }
    },

    setCheck(index) {
      this.renderCheck = index
    },
    cardTitle(card) {
      return card.name == 'Shotgun'
        ? 'Shotgun'
        : card.name
    },
    async filterByHole(hole, isShotgun = false, newShotgun = false) {
      this.renderShotgun = true
      this.setHole.hole = hole
      this.$store.dispatch('teetimes/selectHole', this.setHole)
      if (!isShotgun) {
        this.$store.commit('shotgun/setShotgunByDate', [])
        this.shotgunTime = ''
        this.selectedData.date = this.selectedDate.date
        this.selectedData.hole = hole
        await this.$store.dispatch('teetimes/filterTeetimesByHole', this.selectedData)
      } else {
        this.shotgunTime = 'shotgunTime'
        await this.getShotgunByDate(hole)

        if (newShotgun) {
          this.$store.commit('shotgun/setLoading', false)
          this.$store.commit('shotgun/setClearTeetime', new Date())
          this.$store.commit('teetimes/setShotgunCreated', null)
          this.$store.dispatch('teetimes/getAllTags', true)
          this.currentTab--
        }
      }

      this.$emit('updateShotgunTime', this.shotgunTime)
    },
    getShotgunByDate(time) {
      this.$store.dispatch('shotgun/getShotgunByDate', {
        date: this.selectedDate.date,
        time,
      })
    },
  },
  components: {
    TeeTimeTable,
    Calender,
  },
  watch: {
    async shotgunCreated(time) {
      if (time) {
        this.$store.commit('teetimes/addShotgun', time)
        this.$nextTick(() => {
          this.filterByHole(time, true, true)
          setTimeout(() => this.currentTab++, 300)
        })
      }
    },
    selectedDate: {
      immediate: true,
      deep: true,
      handler(newVal, oldVal) {
        if (newVal.date) {
          this.checkIfPreviousDate()
          this.$forceUpdate()
        }
      },
    },
    getTeetimeSetupData: {
      immediate: true,
      handler(newValue) {
        if (newValue.holes && newValue.holes.length > 0 && !this.initialHole) {
          this.initialHole = newValue.holes[0]; // Set the first hole object to initialHole
          this.filterByHole(this.initialHole); // Call filterByHole with the initial hole
        }
      }
    },
    getTeeTimeByDateList: {
      async handler() {
        await this.$store.dispatch('teetimes/selectHole', {
          hole: this.setHole.hole,
        })
        await this.$store.dispatch('teetimes/filterTeetimesByHole', {
          hole: this.setHole.hole,
          date: this.selectedDate.date,
        })
      },
    },
  },
}
</script>

<style scoped>
.save-undo-shotgun {
  margin-top: 20px;
  display: flex;
  justify-content: end;
}

.clear-sheet {
  margin-top: 8px;
  color: #89bf40;
}

.save-shotgun {
  border: none;
  height: 40px;
  width: 173px;
  background-color: #89bf40;
  color: white;
}

.undo-shotgun {
  border: none;
  height: 40px;
  width: 184px;
  background-color: #6d6d6d;
  color: white;
}

.move-right {
  /* Add your styles to move the element 50px to the right here */
  margin-left: 250px;
  bottom: 50px !important;
}

.move-right .card-body {
  /* Add your styles to move the element 50px to the right here */
  margin-left: -250px;
  top: 100px !important;
  border-color: #222222 !important;
}

.pointer {
  cursor: pointer;
}

@media screen and (max-width: 991px) and (min-width: 350px) {
  .move-right {
    margin-left: 0;
    top: 10px !important;
  }

  .move-right .card-body {
    /* Add your styles to move the element 50px to the right here */
    margin-left: 0px;

    border-color: #222222 !important;
  }
}
</style>
