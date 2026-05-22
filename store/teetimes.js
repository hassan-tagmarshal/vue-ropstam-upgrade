import { ref, reactive } from 'vue'

export const state = () => ({
  teeTimeByDateList: ref([]),
  teetimeByHoleList: ref([]),
  teetimeSetup: ref({}),
  datePicked: reactive({ date: '' }),
  selectedHole: reactive({ hole: '' }),
  todaysDate: reactive({ date: '' }),
  cartTagsList: ref([]),
  walkerTagsList: ref([]),
  searchedPlayers: ref([]),
  ifCourseUsingProvider: reactive({ status: '' }),
  isLoading: false,
  selectedIndex: null,
  isTeetimesCleared: false,
  isShowPlayerDataEntry: false,
})

export const getters = {
  getSelectedIndex(state) {
    return state.selectedIndex
  },
  getTeetimeByHoleList(state) {
    return state.teetimeByHoleList
  },
  //-------------Getter TeeTimes By Date---------
  getTeeTimeByDateList(state) {
    return state.teeTimeByDateList
  },
  //------------Getter Cart Tags-----------------
  getCartTagsList(state) {
    return state.cartTagsList
  },
  //-------------Getter Walker Tags--------------
  getWalkerTagsList(state) {
    return state.walkerTagsList
  },
  //-------------Getter Selected Date-----------
  getSelectedDate(state) {
    return state.datePicked
  },
  //-------------Getter Selected Hole-----------
  getSelectedHole(state) {
    return state.selectedHole
  },
  //-------------Getter Today's Date-----------
  getTodaysDate(state) {
    return state.todaysDate
  },
  //-------------Getter Check If Course Using Provider-----------
  getIfCourseUsingProvider(state) {
    return state.ifCourseUsingProvider
  },
  //-------------Getter Searched Players----------------
  getSearchedPlayers(state) {
    return state.searchedPlayers
  },
  //-------------Getter isLoading----------------
  getIsLoading(state) {
    return state.isLoading
  },
  //-------------Getter isLoading----------------
  getTeetimeSetup(state) {
    return state.teetimeSetup
  },
  //-------------Getter Player Data Entry----------------
  getPlayerDataEntry(state){
    return state.teetimeSetup.playerAssignmentActive;
  },
  getTeetimesCleared(state) {
    return state.isTeetimesCleared;
  },
}
export const mutations = {
  hideDropdown(state, teetimeId) {
    const teetime = state.teeTimeByDateList.find(s => s.id == teetimeId)
    if(teetime) {
      teetime.players.forEach(player => player.isDropdownOpen = false)
    }
  },
  setTeetimesCleared(state, cleared) {
    state.isTeetimesCleared = cleared;
  },
  setSelectedIndex(state, newData) {
    state.selectedIndex = newData
  },
  //-------------Commit Cart Tags-----------------------
  setCartTags(state, data) {
    state.cartTagsList = data
  },
  //-------------Commit Walker Tags---------------------
  setWalkerTags(state, data) {
    state.walkerTagsList = data
  },
  //-------------Commit Picked Date---------------------
  setDatePicked(state, data) {
    state.datePicked.date = data.date
  },
  //-------------Set Selected Hole----------------------
  setSelectedHole(state, data) {
    state.selectedHole.hole = data.hole
  },
  addShotgun(state, data) {
    state.teetimeSetup.shotguns.push(data)
  },
  //-------------Commit TeeTimes By Date---------------
  setTeetimeList(state, data) {
    state.teeTimeByDateList = data
  },
  // Update Teetime Data to reflect on front end
  updateTeetimeGeofence(state, data){
    state.teeTimeByDateList = state.teeTimeByDateList.filter((item) => {
      if(item.id == data.id){
        item.isIgnoreGeofence = data.isIgnoreGeofence
      }
      return item
    })
  },
  updateTeetimePlayerDataEntry(state, data){
    state.teeTimeByDateList = state.teeTimeByDateList.filter((item) => {
      if(item.id == data.id){
        item.playerDataEntryActive = data.playerDataEntryActive
      }
      return item
    })
  },
  
  updateTeetimeDataDirectoryField(state, data) {
    const teetime = state.teeTimeByDateList.find(s => s.id == data.teetimeId)
    if(teetime) {
      const field = teetime.dataDirectoryFields.find(item => item.key == data.field.key)
      if(field) {
        field.value = data.field.value
      } else {
        teetime.dataDirectoryFields.push({
          key: data.field.key,
          value: data.field.value,
        })
      }
    }
  },
  //-------------Commit TeeTimes By Hole---------------
  setTeetimeByHoleList(state, data) {
    state.teetimeByHoleList = data
  },
  //-------------Commit Today's Date------------------
  setTodaysDate(state, data) {
    state.todaysDate.date = data.date
  },
  //-----------Commit Check If Course Using Provider-----------
  setIfCourseUsingProvider(state, data) {
    state.ifCourseUsingProvider.status = data.status
  },
  //-------------Commit Searched Players -----------------
  setSearchedPlayers(state, data) {
    state.searchedPlayers = data
  },
  //-------------Commit Loading ------------------------
  setIsLoading(state, data) {
    state.isLoading = data
  },
  //-------------Commit Teetime Setup -----------------
  setTeetimeSetup(state, data) {
    state.teetimeSetup = data
  },
  addOrRemoveTagFromList(state, {add, tag, teetimeId}) {
    const foundTag = state.cartTagsList
      .concat(state.walkerTagsList)
      .find(_tag => _tag.id == tag.id)

    if(foundTag) {
      if(add) {
        foundTag.assignedTeetimes.push(teetimeId)
      } else {
        foundTag.assignedTeetimes = foundTag.assignedTeetimes.filter(id => id != teetimeId)
      }
    }
  },

  addTagToTeetime(state, {tag, teetimeId}) {
    const teetime = state.teeTimeByDateList.find(teetime => teetime.id == teetimeId)

    let add = true
    if(teetime) {
      if(!teetime.tags) teetime.tags = []
      const tagIndex = teetime.tags.findIndex(_tag => (_tag.id || _tag.deviceId) == tag.id)
      if(tagIndex == -1) {
        teetime.tags.push(tag)
      } else {
        teetime.tags.splice(tagIndex, 1)
        add = false
      }
      const foundTag = state.cartTagsList
        .concat(state.walkerTagsList)
        .find(_tag => _tag.id == tag.id)

      if(foundTag) {
        if(add) {
          foundTag.assignedTeetimes.push(teetimeId)
        } else {
          foundTag.assignedTeetimes = foundTag.assignedTeetimes.filter(id => id != teetimeId)
        }
      }
    }
  },

  clearTeetimeTags(state, teetimeId) {
    for(const teetime of state.teeTimeByDateList) {
      if(teetime.id == teetimeId) {
        teetime.tags = []
        break
      }
    }
  },
}

export const actions = {
  pauseRoundApi(_, payload) {
    const currentTime = new Date()
    const hours = currentTime.getHours().toString().padStart(2, '0')
    const minutes = currentTime.getMinutes().toString().padStart(2, '0')
    const formattedTime = `${hours}:${minutes}`
    const data = {
      "time": payload || formattedTime
    }
    try {
    const res = this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/rounds/pause`, data)
    return res
    } catch (error) {
      console.error("Error pausing rounds:", error);
      throw error
    }
  },
  editPauseRoundApi(_, payload) {
    const data = {
      "time": payload
    }
    try {
      const res = this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/rounds/pause`, data)
      return res
    } catch (error) {
      console.error("Error editing round pause:", error);
      throw error
    }
  },
  deleteRoundPauseApi(_) {
    try {
      const res = this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/rounds/pause`)
      return res
    } catch (error) {
      console.error("Error deleting round pause:", error);
      throw error
    }
  },
  resumeRoundApi(_, payload) {
    const currentTime = new Date()
    const hours = currentTime.getHours().toString().padStart(2, '0')
    const minutes = currentTime.getMinutes().toString().padStart(2, '0')
    const formattedTime = `${hours}:${minutes}`
    const data = {
      "time": payload || formattedTime
    }
    try {

      const res = this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/rounds/resume`, data)
      return res
    } catch (error) {
      console.error("Error resuming rounds:", error);
      throw error
    }
  },
  clearTeetimeTags({ commit, dispatch }, teetimeId) {
    commit('clearTeetimeTags', teetimeId)
    dispatch('assignOrRemoveTag', {
      teetimeId,
      devices: [],
    })
  },
  addTagToTeetime({ commit, dispatch, state }, data) {
    let teetime = null;
    if (state.teeTimeByDateList) {
      teetime = state.teeTimeByDateList.find(teetime => teetime.id == data.teetimeId)
    }
    if(!teetime) {
      return dispatch('shotgun/addTagToTeetime', {
          index: state.selectedIndex,
          ...data,
        }, 
        { root: true },
      )
    }

    if(teetime && teetime.tags && teetime.tags.length == 6) {
      const tagIndex = teetime.tags.findIndex(_tag => (_tag.id || _tag.deviceId) == data.tag.id)
      if(tagIndex == -1) {
        return
      }
    }

    commit('addTagToTeetime', data)
    dispatch('assignOrRemoveTag', {
      teetimeId: data.teetimeId,
      devices: teetime.tags.map(tag => {
        return { id: tag.id || tag.deviceId }
      }),
    });
  },
  //------------Get All Tags----------------------------
  async getAllTags({ commit, state }, force = false) {
    if(!force && (state.walkerTagsList.length || state.cartTagsList.length)) {
      return
    }
    let data
    data = state.datePicked
    let res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/allTags`, data)
    if (res.data != '') {
      var cartObj = res.filter(function (elem) {
        if (elem.isCart == true) return elem
      })
      if (cartObj.length > 0) {
        commit('setCartTags', cartObj)
      }
      var walkerObj = res.filter(function (elem) {
        if (elem.isCart == false) return elem
      })
      if (walkerObj.length > 0) {
        commit('setWalkerTags', walkerObj)
      }
    }
  },
  //------------TeeTimes By Date------------------------
  async fetchTeetimesByDate({ commit }, data) {
    try {
      const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimeByDate`, data)
      commit('setTeetimeList', res || [])
    } catch (error) { 
      console.error("Error fetching tee times by date:", error);
      commit('setTeetimeList', [])
    }
  },

   async fetchDefaultTeetimeByDate({ commit }, data) {
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/getDefaultTeetimeByDate`, data)
        commit('setTeetimeList', res || [])
      } catch (error) {
        console.error("Error fetching default tee times:", error);
        commit('setTeetimeList', [])
      }
  },

  async setTeetimeListData({ commit }, data) {
    commit('setTeetimeList', data)
  },
  //-----------Filter TeeTimes By Hole------------------
  async filterTeetimesByHole({ commit, state }, data) {
    let teetimesByHole = state.teeTimeByDateList
    commit('setIsLoading', true)
    try {
      var hole = data.hole
      if (teetimesByHole != '' && teetimesByHole != 'undefined') {
        if (hole.name == 'Shotgun') {
          var valObj = teetimesByHole.filter(function (elem) {
            if (elem.isShotgun == true) return elem
          })
        } else {
          var valObj = teetimesByHole.filter(function (elem) {
            if (elem.startSection == hole.startSection) return elem
          })
        }
        commit('setTeetimeByHoleList', valObj)
      } else {
        commit('setTeetimeByHoleList', (valObj = ''))
      }
      commit('setIsLoading', false)
    } catch (error) {
      commit('setIsLoading', false)
    }
  },
  //--------------Sync Teetime----------------------
  async syncTeetime({ commit, state }) {
    try {
      const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/sync`)
      commit('setTeetimeList', res || [])
    } catch (error) {}
  },
  //--------------updateGeoFenceStatus----------------
  async updateGeoFenceStatus({ commit, state }, data) {
    
    // Update Teetime Data to reflect on front end
    commit('updateTeetimeGeofence', data)
    await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/ignoreGeofence`, data)
  },
  //--------------updatePlayerDataEntryStatus----------------
  async updatePlayerDataEntryStatus({ commit }, data) {
    // Update Teetime Data to reflect on front end
    commit('updateTeetimePlayerDataEntry', data)
    const payload = { playerDataEntryActive: data.playerDataEntryActive }
    await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/${data.id}/playerdataentry`, payload)
  },
  //--------------updateDataDirectoryFields ----------------
  async updateDataDirectoryFields({ commit, state }, data) {
    commit('updateTeetimeDataDirectoryField', data)
    this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/saveDataDirectoryField`, data)
  },
  //--------------Assign Or remove Tags----------------
  async assignOrRemoveTag({ dispatch}, data) {
    try {
      await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/assignOrRemoveTag`, data)
      dispatch('getAllTags', true)
    } catch (error) {
      console.log('Error assigning or removing tag:', error)
    }
  },
  //--------------Assign a Player to Teetime----------------
  async assignPlayerToTeetime({ commit }, data) {
    try {
      await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/assignPlayerToTeetime`, data)
    } catch (error) {}
  },
  //--------------Set Selected Hole----------------
  async selectHole({ commit }, data) {
    commit('setSelectedHole', data)
  },
  //--------------Set Todays Date----------------
  async setTodaysDate({ commit }) {
    let form = reactive({
      date: '',
    })
    let date = new Date()
    let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
    form.date = result
    commit('setTodaysDate', form)
  },
  //--------------Check If Course Using Provider----------------
  async checkIfCourseUsingProvider({ commit }) {
    try {
      const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/checkIfCourseUseProvider`)
      commit('setIfCourseUsingProvider', res)
    } catch (error) {}
  },
  //-------------Create New Player---------------------------
  async addPlayer({ commit }, data) {
    try {
      const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/createPlayer`, data)
      return res
    } catch (error) {
      return null
    }
  },
  //------------Search Player------------------------------
  async searchPlayer({ commit }, data) {
    try {
      const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/searchPlayersByName/${data}`)
      if (res) {
        commit('setSearchedPlayers', res)
      } else {
        commit('setSearchedPlayers', null)
      }
    } catch (error) {}
  },
  //-----------Remove Player--------------------------------
  async removePlayer({ commit }, data) {
    try {
      await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/removePlayer`, data)
    } catch (error) {}
  },
  //----------Teetime Setup--------------------------------
  async getTeetimeSetup({ commit, dispatch, state }) {
    try {
      if(state.datePicked.date == '') {
        dispatch('setTodaysDate')
        commit('setDatePicked', state.todaysDate)
      }
      const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimesSetup`, state.datePicked)
      commit('setTeetimeSetup', res)
    } catch (error) {}
  },
    //----------update Teetime Setup--------------------------------
  async updateTeetimeSetup({ dispatch } ,data ) {
    try {
      await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimesSetup`, data);
      dispatch('getTeetimeSetup');
    } catch (error) {} 
  },
}