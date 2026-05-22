<template>
    <!-- Player Drop Down Fields -->
    <div v-on:click="!addUser" v-if="isHide1" class="player-dropdown" ref="dropdown" v-on:click.prevent>
      <div v-if="isHide1">
        <input
          ref="search"
          v-if="!createToggle"
          v-model="searchPlayer"
          @keyup="performSearch(searchPlayer)"
          placeholder="Search"
          class="search-input"
        />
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
    props: ['teetimeId', 'playerSlot'],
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
      document.body.addEventListener('click', this.handleClickOutside);
      this.$refs.search.focus()
      this.playerSearch("") // Bring records after loading the dropdown
    },
    beforeUnmount() {
      document.body.removeEventListener('click', this.handleClickOutside);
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
      handleClickOutside(event) {
      const dropdown = this.$refs.dropdown; // Assuming you have a ref named 'dropdown'
      if (dropdown && typeof dropdown.contains === 'function' && !dropdown.contains(event.target)) {
        // Clicked outside of the dropdown, hide it
        this.isHide1 = true;
      }
    },
      // ---------------CREATE NEW PLAYER-----------------
     async teetimeAddPlayer() {
        try {
          const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/createPlayer`, this.createPlayer);
          this.$emit('newPlayerAdded', { id: response.playerId, firstname: this.createPlayer.firstname, surname: this.createPlayer.surname });
        } catch (error) {
            console.error('Error while adding player:', error);
            // Handle the error if needed
        }
      },

      showAddPlayer() {
        this.isHide2 = !this.isHide2
      },

      async onChangeOption(playerId, player) {
        if (this.selectedHole.hole.name != 'Shotgun') {
          this.selectedPlayer.playerId = playerId
          this.selectedPlayer.teetimeId = this.teetimeId
          this.selectedPlayer.playerSlot = this.playerSlot
          await this.$store.dispatch('teetimes/assignPlayerToTeetime', this.selectedPlayer)
          this.isHide1 = null
          this.addUser = null

          let name = player.name.split(' ')
          let firstName = name[0]
          let surName = name[1]
          let playerDataObject = {
            firstname: firstName,
            surname: surName,
            slot: parseInt(this.playerSlot),
            _id: playerId,
            teetime_id: this.teetimeId,
          }
          this.$emit('playerSelected', playerDataObject)
          this.$emit('hideDropdown')
        } else {
          this.$emit('playerSelected', player)
        }
      },

      async playerSearch(search) {
        this.searchString = search;
        await this.$store.dispatch('teetimes/searchPlayer', search);

        if (this.getSearchedPlayers !== '') {
          if (this.getSearchedPlayers.message == undefined) {
            this.players = this.getSearchedPlayers
          } else if (this.getSearchedPlayers.message != undefined) {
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

