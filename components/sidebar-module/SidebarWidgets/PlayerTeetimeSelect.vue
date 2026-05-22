<template>
  <div class="player-teetime-select" @dragover.stop>
    <!-- **Player Teetime Select Popover Start** -->
    <!-- Conditional rendering for a hidden popover when `seen` is false -->
    <template v-if="seen == false">
      <div class="highlighted-player-teetime-select-widget p-0" id="hide"></div>
    </template>
    <!-- **Player Teetime Select Popover End** -->

    <!-- **Players & Teetimes Select Popover Start** -->
    <div class="bar-main highlighted-text-select-player" v-show="isShow">
      <div class="settings-round">
        <div class="players-round-left">
          <!-- Section title -->
          <p>Players & Teetimes</p>
          <!-- Close button for the popover -->
          <img src="~@/assests/icons/close.svg" alt="" class="img-fluid" @click="isShow = !isShow" />
        </div>
      </div>

      <!-- Input fields for creating a new player -->
      <div class="auto-assigned-player input-select-player">
        <!-- First name input -->
        <el-input placeholder="First Name" v-model="createPlayer.firstname" clearable></el-input>
        <!-- Last name input -->
        <el-input placeholder="Last Name" v-model="createPlayer.surname" clearable></el-input>
        <!-- Button to create a player and toggle the visibility of the popover -->
        <el-button type="success" class="w-100 create-player-select" @click="; (isShow = !isShow), AddPlayer()" plain>
          Create Player
        </el-button>
      </div>
    </div>
    <!-- **Players & Teetimes Select Popover End** -->

    <div class="sidebar-module-main bar-main" v-if="!getStatus || showTeeTimeSheet == true">
      <!-- **Players & Teetimes Select Widget Start** -->
      <div class="players-round-left">
        <p>Players & Teetimes</p>
      </div>

      <el-row :gutter="10" class="settings-players-assistance-row-select-players">
        <!-- Tee time selector -->
        <el-col :xs="6" :sm="6" :md="6" :lg="6" :xl="6" class="players-control-info">
          <div class="grid-content bg-purple">
            <!-- Increment button for selecting the next tee time -->
            <div class="round-add-number" @click="increment()">
              <img src="~@/assests/icons/plus.svg" alt="" />
            </div>
            <!-- Display selected tee time -->
            <div class="round-number-control-select-player">
              <span>
                {{ getTeeTimeByDate[this.counter] ? getTeeTimeByDate[this.counter].time : 'NO' }}
              </span>
              <p>Teetime</p>
            </div>
            <!-- Decrement button for selecting the previous tee time -->
            <div class="round-minus-number" @click="decrement()">
              <img src="~@/assests/icons/minus.svg" alt="" />
            </div>
          </div>
        </el-col>

        <!-- Player slots selection -->
        <el-col :xs="18" :sm="18" :md="18" :lg="18" :xl="18" class="players-control-info add-field-info mt-0">
          <div class="grid-content bg-purple add-field-player">
            <!-- Loop through player slots to create a dynamic v-select component for each slot -->
            <div v-for="(player, index) in playersSlots" :key="index" class="grid-content bg-purple slots-items"
              @click="selectClick">
              <v-select class="v-select-player player-select-widget w-100" :ref="'select-' + index"
                :placeholder="'Player ' + (index + 1)" @search="playerSearch" browserAutocomplete="false"
                @input="selectPlayer(index)" v-model="playersSlots[index].selectedPlayer" :options="players"
                label="name">
                <!-- Custom footer for creating a new player -->
                <template #list-footer>
                  <el-button type="success" class="w-100 select-add-player mb-2" plain
                    @click="showCreatePlayerModal(index)">
                    Create Player
                  </el-button>
                </template>
              </v-select>
              <!-- Using Element UI icon -->
              <i class="el-icon-delete delete-icon" @click="confirmDelete(index)"></i>
            </div>
          </div>
        </el-col>
      </el-row>

      <!-- Button to assign tags to players -->
      <div class="button-round">
        <el-button @click="assignTag" type="success" class="w-100">
          <img src="~@/assests/icons/clock.svg" width="16" height="16" alt="" />
          &nbsp; Assign Tag
        </el-button>
      </div>
      <!-- **Players & Teetimes Select Widget End** -->
    </div>
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'
import { mapGetters, mapMutations } from 'vuex'
import { ref, reactive } from 'vue'
import { checkVisibility } from '@/utils/helpers'
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";

export default {
  props: {
    playersTeetimesToggle: {
      type: Boolean,
      default: true,
    },
    playerData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    // playerData: {
    //   immediate: true,
    //   deep: true,
    //   handler(newValue, oldValue) {
    //     this.roundId = newValue.roundId;
    //     console.log ("second player roundID",  this.roundId)
    //     this.updateData(newValue)
    //   },
    // },
    playerData: {
      immediate: true,
      deep: true,
      async handler(newValue, oldValue) {
        this.roundId = this.roundId ? 0 : (newValue && newValue.roundId) || 0;
        console.log("second player roundID", this.roundId)
        await this.updateData(newValue)

        // await this.setCounterValue(this.getTeetimesByCurrentDate)
      },
    },
    playersTeetimesToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, 'Players and Teetimes')
      },
    },
    counter(newCounter) {
      this.updatePlayerSlots(newCounter);
    },

    getTeeTimeByDate(newVal) {
      if (newVal && newVal.length > 0) {
        this.updatePlayerSlots(0); // Assuming counter 0 is the initial load
      }
    }
  },
  mounted() {
    this.seen = checkVisibility(this.getWidgetOrder, 'Players and Teetimes')
    console.log('Round ID: Select Player Teetime', this.getRoundId); // This will log the value of getRoundId when the component mounts

    this.$store.dispatch('tagSideBar/getRoundInformation')
    this.todaysTeetimes();
    console.log("this date teetime:", this.getTeeTimeByDate)

    this.updatePlayerSlots(0);

  },
  computed: {
    ...mapGetters('tagSideBar', ['getRoundId', 'getWidgetOrder', 'getTeetimesByRoundID']),

    getSearchedPlayers() {
      return this.searchedPlayers
    },
    getTeeTimeByDate() {
      return this.todaysTeetimesData;
    },
    getRoundInformation() {
      return this.$store.getters['tagSideBar/getRoundInformation']
    },
    getStatus() {
      return this.$store.getters['teetimes/getIfCourseUsingProvider'].status;
    },
    currentTeeTimePlayers() {
      return this.getTeeTimeByDate[this.counter]?.players || [];
    },

  },
  data() {
    return {
      showTeeTimeSheet: false,
      roundId: '',
      getPlayersId: [],
      todaysTeetimesData: '',
      seen: '',
      searchedPlayers: '',

      showTeetimes: reactive([]),
      form: reactive({
        date: '',
      }),
      selectedTeetime: '',
      players: ref([]),
      playersSlots: Array.from({ length: 4 }, () => ({ selectedPlayer: '' })),
      createPlayerSlot: null,
      createPlayer: reactive({
        firstname: '',
        surname: '',
        lastround: '',
      }),
      isShow: false,
      counter: 0,
      inputFirst: '',
      inputLast: '',
      teetTimes: [],
      selectedPlayer: {
        id: '',
        firstname: '',
        lastname: '',
      },
      assignTeetime: reactive({
        roundId: '',
        teetimeId: '',
        teetime: '',
        holeNumber: '',
        tag: '',
        startSection: '',
        playerIds: [
          {
            playerId: '',
            slot: 1,
          },
          {
            playerId: '',
            slot: 2,
          },
          {
            playerId: '',
            slot: 3,
          },
          {
            playerId: '',
            slot: 4,
          },
        ],
      }),
    }
  },
  methods: {
    ...mapMutations('tagSideBar', ['setWidgetCheck']),

    updateData(newData) {
      this.checkIfPlayerTeetimes()
    },
    viewTeesheet() {
      this.showTeeTimeSheet = true;
    },
    //-----------------UPLOAD FILE-----------------
    async uploadFile(event) {
      const uploadCsvForm = new FormData();
      let file = this.$refs.file.files[0];
      if (file.type.split("/")[1] == "csv") {
        uploadCsvForm.append("file", file);
        try {
          const res = await this.$axios.$post(
            `${this.$auth.$storage.getLocalStorage("baseUrl")}/players/upload`,
            uploadCsvForm
          );
          if (res.message = 'File uploaded successfully.') {
            this.$vToastify.success("File Uploaded Successfully");
          }
        } catch (err) {
          this.$vToastify.error("File Uploading Failed!!");
          console.log("Errors", err);
        }
      } else {
        this.$vToastify.info("File Should Be In CSV Format");
      }
    },
    selectClick() {
      this.searchPlayer();
    },

    //------------Search Player------------------------------
    async searchPlayer(data = '') {
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/searchPlayersByName/${data}`)
        if (res) {
          this.players = res
        } else {
          this.players = []
        }
      } catch (error) { }
    },

    //-----------Search Player-----------------
    async playerSearch(search) {
      // Populate players list from the search results
      const response = await this.$axios.$get(`/dashboard/searchPlayersByName/${search}`);
      this.players = response || [];
    },
    //-----------Teetimes By Current Date-----------------
    async getTeetimesByCurrentDate() {
      if (this.todaysTeetimesData) {
        this.teetTimes = await this.todaysTeetimesData.map((item) => ({
          id: item.id,
          time: item.time,
          playersname: item.players.map(player => ({
            name: player.firstname + ' ' + player.surname,
            slot: player.slot
          }))
        }));
      }
      console.log("teetTimes data value:", this.teetTimes);
    },
    //----------Select Player----------------------
    async selectPlayer(slotIndex) {
      const selectedPlayer = this.playersSlots[slotIndex].selectedPlayer;
      if (selectedPlayer) {
        await this.assignPlayerToTeetime(selectedPlayer.id, slotIndex);
      } else {
        this.assignTeetime.playerIds[slotIndex].playerId = '';
      }
    },
    async assignPlayerToTeetime(playerId, slotIndex) {
      const teeTimeID = this.getTeeTimeByDate[this.counter]?.id || null;
      const selectedPlayer = {
        teetimeId: teeTimeID,
        playerId: playerId,
        playerSlot: slotIndex
      };
      await this.$store.dispatch('teetimes/assignPlayerToTeetime', selectedPlayer);
    },
    showCreatePlayerModal(slotIndex) {
      this.isShow = true;
      this.createPlayerSlot = slotIndex;
    },
    async assignTag() {
      let teeTimeID = this.todaysTeetimesData[this.counter] ? this.getTeeTimeByDate[this.counter].id : null
      let payload = {
        teetimeId: teeTimeID,
        roundId: this.roundId
      }
      if (teeTimeID != null) {
        let res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/assignTeetimeToActiveRound`, payload)
        if (res) {
          this.setWidgetCheck('auto-assigned')

          this.$emit("hidePlayerSelect")
        }
      }
    },

    async AddPlayer() {
      const response = await this.$axios.$post(`/dashboard/createPlayer`, this.createPlayer);
      if (response) {
        const newPlayer = {
          playerId: response.playerId,
          firstname: this.createPlayer.firstname,
          surname: this.createPlayer.surname,
          name: `${this.createPlayer.firstname} ${this.createPlayer.surname}`, // Full name for display
        };

        // Add the new player to the players array
        this.players.push(newPlayer);

        // Assign the full player object to selectedPlayer in the current slot
        this.playersSlots[this.createPlayerSlot].selectedPlayer = newPlayer;

        // Optionally, call other functions using playerId if needed
        await this.assignPlayerToTeetime(response.playerId, this.createPlayerSlot);
      }
      console.log("addplayer res:", response);
    },
    //-------------------------Todays Teetimes------------------------
    async todaysTeetimes() {
      let date = new Date()
      let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
      this.form.date = result
      this.showTeetimes = await this.teetimesByDate(this.form)
    },
    //--------------Teetimes By Date----------------------
    async teetimesByDate(data) {
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimeByDate`, data)
        this.todaysTeetimesData = res;
        console.log("response todays teetimebydates", res)
        this.getTeetimesByCurrentDate();
        console.log("response getTeetimesByCurrentDate", this.getTeetimesByCurrentDate())
        return res
      } catch (error) { }
    },
    //-----------------Check If we have to show card Teetime-------------------------
    async checkIfPlayerTeetimes() {
      if (this.getTeetimesByRoundID) {
        return false
      } else {
        return true
      }
    },
    //-----------------Increment Teetime-------------------------
    async increment() {
      if (this.counter < this.getTeeTimeByDate.length - 1) {
        await this.counter++
      }
    },
    //-----------------Decrement Teetime-----------------------
    async decrement() {
      if (this.counter > 0) {
        await this.counter--
      }
    },
    updatePlayerSlots(counter) {
      const currentPlayers = this.getTeeTimeByDate[counter]?.players || [];

      // Initialize playersSlots array with empty slots if needed
      this.playersSlots = Array.from({ length: 4 }, () => ({ selectedPlayer: '' }));

      // Map the players data by slot
      currentPlayers.forEach(player => {
        // Ensure slot index is valid and within range
        if (player.slot >= 0 && player.slot < this.playersSlots.length) {
          this.playersSlots[player.slot].selectedPlayer = `${player.firstname || ''} ${player.surname || ''}`;
        }
      });

      console.log("current player items:", currentPlayers);
      console.log("mapped player slots:", this.playersSlots);
    },

    async confirmDelete(index) {
      const teeTimeID = this.getTeeTimeByDate[this.counter]?.id;
      const currentTeetime = this.getTeeTimeByDate[this.counter];
      const playerInSlot = currentTeetime?.players?.find(p => p.slot === index);

      if (!teeTimeID || !playerInSlot) {
        this.$vToastify?.error('Unable to remove player - missing data');
        return;
      }

      try {
        const payload = {
          teetimeId: teeTimeID,
          playerId: playerInSlot._id,
          slot: index
        };

        await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/removePlayer`,
          payload
        );

        // Update only the specific slot
        this.playersSlots[index].selectedPlayer = '';

        // Update the players array in todaysTeetimesData for the current teetime
        if (this.todaysTeetimesData[this.counter]?.players) {
          this.todaysTeetimesData[this.counter].players =
            this.todaysTeetimesData[this.counter].players.filter(
              p => p.slot !== index
            );
        }

        this.$vToastify?.success('Player removed successfully');
      } catch (error) {
        console.error('Error removing player:', error);
        this.$vToastify?.error('Failed to remove player');
      }
    },

  },
  components: {
    vSelect,
  },
}
</script>

<style scoped>
.clear-teetimes-text {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
}

.add-field-player :deep(.vs__selected) {
  width: 140px !important;
  overflow: hidden !important;
  display: inline-block !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}

.add-field-player :deep(.vs__selected-options) {
  align-items: center;
}

.upload-btn {
  width: 100% !important;
  height: 36px !important;
  padding-left: 10px !important;
  align-items: center;
  border: none !important;
}

.settings-players-assistance-row {
  display: flex;
  border-radius: 4px;
  height: 70px !important;
  width: 100% !important;
}

.add-field-player .slots-items {
  height: 41px !important;
  margin: 0px !important;
}

.player-teetime-select :deep(.vs__clear) {
  display: none;
}
.delete-icon {
  cursor: pointer;
  color: #909399;
  margin-left: 7px;
  font-size: 16px;
  display: flex;
  z-index: 1;
  align-items: center;
  position: absolute;
  right: 33px;
  margin-top: 3px;
}

.delete-icon:hover {
  color: #F56C6C;
}

.slots-items {
  display: flex;
  align-items: center;
}
</style>
<style>
.v-select-player .vs__dropdown-menu {
  max-height: 100px !important;
  /* Set the maximum height for the dropdown list */
  overflow-y: auto !important;
  /* Enable vertical scrolling */
  overflow-x: hidden !important;
  /* Hide horizontal scrolling */
}

/* Optional: Customize the scrollbar appearance */
.v-select-player .vs__dropdown-menu::-webkit-scrollbar {
  width: 5px !important;
  /* Set the width of the scrollbar */
}

.v-select-player .vs__dropdown-menu::-webkit-scrollbar-thumb {
  background-color: #c1c1c1 !important;
  /* Set the color of the scrollbar thumb */
  border-radius: 4px;
  /* Set the border radius for rounded corners */
}

.v-select-player .vs__dropdown-menu::-webkit-scrollbar-track {
  background-color: #f1f1f1 !important;
  /* Set the color of the scrollbar track */
}
</style>
