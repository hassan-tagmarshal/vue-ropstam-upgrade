<template>
  <!-- Player Drop Down Fields -->
  <div v-on:click="!addUser" v-if="isHide1">
    <div v-if="isHide1">
      <input ref="search" v-if="!createToggle" v-model="searchPlayer" @keyup="performSearch(searchPlayer)"
        placeholder="Search" class="search-input" />
      <div class="player-options">
        <template v-for="player in players" v-if="!createToggle">
          <div class="players-list" @click="onChangeOption(player.id, player)">{{ player.name }}</div>
        </template>
        <template v-if="createToggle">
          <input class="create-player-input" v-model="createPlayer.firstname" placeholder="First Name" />
          <input class="create-player-input mt-2" v-model="createPlayer.surname" placeholder="Last Name" />
        </template>
        <hr />
        <button v-if="createToggle" @click="teetimeAddPlayer()" class="create-player-btn">Add New Player</button>
        <button v-else @click="createHandler" class="create-player-btn ps-3">Create Player</button>
      </div>
    </div>
    <div v-else>
      <div class="player-options">
        <template v-if="createToggle">
          <input class="create-player-input=" v-model="createPlayer.firstname" placeholder="First Name" />
          <input class="create-player-input mt-2" v-model="createPlayer.surname" placeholder="Last Name" />
        </template>
        <hr />
        <button v-if="createToggle" @click="teetimeAddPlayer()" class="create-player-btn">Add New Player</button>
        <button v-else @click="createToggle = !createToggle" class="create-player-btn ps-3">Create Player</button>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { ref, reactive } from 'vue'
import vSelect from 'vue-select'
import { mapGetters } from 'vuex'
import { debounce } from 'lodash'

Vue.component('v-select', vSelect)

export default {
  props: ['teetimeId', 'playerSlot', 'selectedHole'],
  data() {
    return {
      searchString: '',
      fullName: '',
      createToggle: false,
      searchPlayer: '',
      createPlayer: reactive({
        firstname: '',
        surname: '',
      }),
      selectedPlayer: reactive({
        teetimeId: '',
        playerId: '',
        playerSlot: '',
      }),
      testDate: reactive({
        date: '2022-11-24',
      }),
      selectedData: reactive({
        date: '',
        hole: '',
      }),

      players: ref([]),
      addUser: true,
      isHide1: true,
      isHide2: true,
      selected: '',
      firstname: '',
      lastname: '',
    }
  },
  mounted() {
    this.$refs.search.focus()
    this.playerSearch("") // Bring records after loading the dropdown
  },
  created() { },
  components: {},
  computed: {
    ...mapGetters('teetimes', ['getSelectedDate', 'getSelectedHole', 'getTodaysDate', 'getSearchedPlayers']),
    selectedDate() {
      return this.$store.getters['teetimes/getSelectedDate']
    },
    selectedHole() {
      return this.$store.getters['teetimes/getSelectedHole']
    },
  },
  methods: {
    addPlayer() { },
    // ---------------CREATE NEW PLAYER-----------------
    async teetimeAddPlayer() {
      let res = ''
      res = await this.$store.dispatch('teetimes/addPlayer', this.createPlayer)
      if (res != null) {
        console.log('res', res);
        console.log('this.selectedPlayer', this.selectedPlayer);

        this.selectedPlayer.playerId = res.playerId;
        this.selectedPlayer.teetimeId = this.teetimeId;
        this.selectedPlayer.playerSlot = parseInt(this.playerSlot);
        await this.$store.dispatch('teetimes/assignPlayerToTeetime', this.selectedPlayer)
      }
      let playerDataObject = {
        firstname: this.createPlayer.firstname,
        surname: this.createPlayer.surname,
        slot: parseInt(this.playerSlot),
        _id: res.playerId,
        teetime_id: this.teetimeId,
      }
      this.$emit('playerSelected', playerDataObject)
      this.isHide1 = !this.isHide1
      // this.refresh();
    },

    showAddPlayer() {
      this.isHide2 = !this.isHide2
    },

    async onChangeOption(playerId, player) {

      // if (this.selectedHole.hole != 'Shotgun') {
        this.selectedPlayer.playerId = playerId
        this.selectedPlayer.teetimeId = this.teetimeId
        this.selectedPlayer.playerSlot = this.playerSlot
        await this.$store.dispatch('teetimes/assignPlayerToTeetime', this.selectedPlayer)
        this.isHide1 = null
        this.addUser = null

        let playerDataObject = {
          firstname: player.name,
          surname: '',
          slot: parseInt(this.playerSlot),
          _id: playerId,
          teetime_id: this.teetimeId,
        }
        this.$emit('playerSelected', playerDataObject)
      // } else {
      //   this.$emit('playerSelected', player)
      // }

      // this.refresh();
    },

    //-----------SEARCH CALLBACK-----------------
    // async playerSearch(search) {
    //   this.searchString = search
    //   await this.$store.dispatch('teetimes/searchPlayer', search)
    //   if (this.getSearchedPlayers !== '') {
    //     if (this.getSearchedPlayers.message == undefined) {
    //       this.players = await [...new Set(this.getSearchedPlayers)]
    //     } else if (this.getSearchedPlayers.message != undefined) {
    //       this.players = []
    //     }
    //   } else {
    //     this.players = []
    //   }
    // },

    async playerSearch(search) {
      this.searchString = search;
      await this.$store.dispatch('teetimes/searchPlayer', search);

      if (this.getSearchedPlayers !== '') {

        if (this.getSearchedPlayers.message == undefined) {
          // Filter players whose names start with the search query
          // this.players = this.getSearchedPlayers.filter(player => player.name.toLowerCase().startsWith(search.toLowerCase()));
          this.players = this.getSearchedPlayers;
        }
        else if (this.getSearchedPlayers.message != undefined) {
          this.players = [];
        }
      } else {
        this.players = [];
      }
    },
    //------------CREATE SEARCHED--------------------
    createHandler() {
      this.createToggle = !this.createToggle
      if (this.players.length == 0) {
        let name = this.searchString.split(' ')
        this.createPlayer.firstname = name[0]
        this.createPlayer.surname = name[1]
      }
    },
    //-------------SEARCH HANDLER------------------
    performSearch(keyWords) {
      this.debouncedSearch(keyWords)
    },
    //-------------DEBOUNCED SEARCH------------------
    debouncedSearch: debounce(function (keyWords) {
      this.playerSearch(keyWords)
    }, 400),
    async refresh() {
      this.selectedData.hole = this.selectedHole.hole
      this.selectedData.date = this.selectedDate.date
      if (this.selectedHole.hole != '' && this.selectedDate.date != '') {
        await this.$store.dispatch('teetimes/filterTeetimesByHole', this.selectedData)
      } else if (this.selectedHole.hole != '' && this.selectedDate.date == '') {
        await this.$store.dispatch('teetimes/filterTeetimesByHole', this.selectedData)
      } else if (this.selectedHole.hole == '' && this.selectedDate.date != '') {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.selectedDate)
      } else if (this.selectedHole.hole == '' && this.selectedDate.date == '') {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.getTodaysDate)
      } else {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.getTodaysDate)
      }
    },
  },
}
</script>

<style></style>
