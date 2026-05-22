export const state = () => ({
  isLoading: false,
  lastNine: [],
  selectedTime: '',
  shotgunType: '18',
  goalTime: '',
  startSection: null,
  displayedData: [],
  retroactively: [],
  shotgunRowData: [],
  shotgunTeetimes: [],
  shotgunByDate: [],
  clearTeetime: 0,
  shotgunCreated: null,
})

export const getters = {
  getShotgunRowData(state) {
    return state.shotgunRowData
  },
  //-------------GET DISPLAYED DATA-----------
  getDisplayedData(state) {
    return state.displayedData
  },
  getShotgunType(state) {
    return state.shotgunType
  },
  getShotgunTeetimes(state) {
    return state.shotgunTeetimes
  },
  getShotgunByDate(state) {
    return state.shotgunByDate
  },
  getGoalTime(state) {
    return state.goalTime
  },
  getSelectedTime: (state) => state.selectedTime,
  getLastNine: (state) => state.lastNine,
  getRetroactivelyData: (state) => state.retroactively,
  isLoading: (state) => state.isLoading,
  hasTags: (state) => !state.shotgunRowData.groupA || state.shotgunRowData.groupA.length,
  getClearTeetime: (state) => state.clearTeetime,
  getShotgunCreated: (state) => state.shotgunCreated,
}

export const mutations = {
  openDropDown(state, {data, playerIndex}) {
    data.players[playerIndex].isDropdownOpen = !data.players[playerIndex].isDropdownOpen
  },
  selectedGunshotPlayer(state, {data, tempShoutGunValue}) {
    state.shotgunTeetimes[tempShoutGunValue.index].players[tempShoutGunValue.playerIndex].data = data
    state.shotgunTeetimes[tempShoutGunValue.index].players[tempShoutGunValue.playerIndex].isDropdownOpen = false
  },
  hideDropdown(state, tempShoutGunValue) {
    state.shotgunTeetimes[tempShoutGunValue.index].players[tempShoutGunValue.playerIndex].isDropdownOpen = false
  },
  removePlayerShotgunTime(state, {teeTimeId, playerId, slot}) {
    // Find the object with the specified teeTimeId
    console.log('teeTimeId, playerId, slot', teeTimeId, playerId, slot);
    const teeTimeObject = state.shotgunByDate.find(item => item.id === teeTimeId);
    if (teeTimeObject) {
      // Filter out the player with the specified playerId from the players array
      teeTimeObject.players = teeTimeObject.players.filter(player => !(player._id === playerId && player.slot === slot));
    }
  },
  updateGeoFenceStatus(state, { index, isIgnoreGeofence }) {
    state.shotgunByDate[index].isIgnoreGeofence = isIgnoreGeofence
  },
  updatePlayerDataEntryStatus(state, { index, playerDataEntryActive }) {
    state.shotgunByDate[index].playerDataEntryActive = playerDataEntryActive
  },
  updateShotgunTeetimeGeoFence(state, { index, isIgnoreGeofence }) {
    if (state.shotgunTeetimes[index]) {
      state.shotgunTeetimes[index].isIgnoreGeofence = isIgnoreGeofence
    }
  },
  updateShotgunTeetimePlayerDataEntry(state, { index, isPlayerDataEntryActive }) {
    if (state.shotgunTeetimes[index]) {
      state.shotgunTeetimes[index].isPlayerDataEntryActive = isPlayerDataEntryActive
    }
  },
  removeShotgunTeetimePlayer(state, { teetimeIndex, playerIndex }) {
    if (state.shotgunTeetimes[teetimeIndex] && state.shotgunTeetimes[teetimeIndex].players[playerIndex]) {
      state.shotgunTeetimes[teetimeIndex].players[playerIndex].data = null
    }
  },
  updateDataDirectoryFields(state, data) {
    const teetime = state.shotgunByDate.find(s => s.id == data.teetimeId)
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
  setShotgunTeetimes(state, data) {
    state.shotgunTeetimes = data
  },
  addGroupBRow(state, data) {
    const holeNumber = data.holeNumber.replace('A', 'B')
    const players = []
    for(let i = 0; i < 6; i++) {
      players.push({ isDropdownOpen: false })
    }
    state.shotgunTeetimes[data.index].isBGroup = true
    state.shotgunTeetimes.splice(data.index + 1, 0, {
      holeNumber,
      hasParent: true,
      tags: [],
      players,
      isPlayerDataEntryActive: false,
      isIgnoreGeofence: false,
    })
  },
  removeGroupBRow(state, index) {
    state.shotgunTeetimes[index - 1].isBGroup = false
    state.shotgunTeetimes.splice(index, 1)
  },
  setShotgunByDate(state, data) {
    state.shotgunByDate = data
  },
  addLastNine(state, lastNineValue) {
    state.lastNine = lastNineValue
  },
  setLoading(state, loading = true) {
    state.isLoading = loading
  },
  setShotgunCreated(state, time) {
    state.shotgunCreated = time
  },
  setSelectedTime(state, time) {
    state.selectedTime = time
  },
  addShotgunType(state, selectedShotgunType) {
    state.shotgunType = selectedShotgunType
  },
  setGoalTime(state, time) {
    state.goalTime = time
  },
  addStartSection(state, selectedShotgunSection) {
    console.log('selectedShotgunSection', selectedShotgunSection);
    state.startSection = selectedShotgunSection
  },
  setDisplayedData(state, newData) {
    state.displayedData = newData
  },
  setRetroactivelyData(state, newData) {
    state.retroactively = [...newData]
    for(const shotgun of state.retroactively) {
      const tags = shotgun.tags
      const index = state.shotgunTeetimes.findIndex(elm => elm.holeNumber == `${shotgun.hole}A`)
      console.log('index:', index, shotgun);
      if(shotgun.group == 'A') {
        state.shotgunTeetimes[index].tags = tags
      } else if(index != -1) {
        const teetime = state.shotgunTeetimes[index]
        // this.addGroupBRow(this.shotgunTeetimes[index], index, tags)

        const holeNumber = teetime.holeNumber.replace('A', 'B')
        const players = []
        for(let i = 0; i < 6; i++) {
          players.push({ isDropdownOpen: false })
        }
        state.shotgunTeetimes[index].isBGroup = true
        state.shotgunTeetimes.splice(index + 1, 0, {
          holeNumber,
          hasParent: true,
          tags: tags,
          players,
          isPlayerDataEntryActive: false,
          isIgnoreGeofence: false,
        })

      }
    }
  },
  setShotgunRowData(state, newData) {
    state.shotgunRowData = newData
  },
  setClearTeetime(state, newData) {
    state.clearTeetime = newData
  },
  setHoleNumbers(state) {
    const shotgunType = state.getShotgunType || 18
    if (state.shotgunTeetimes.length == 0) {
      for (let i = 1; i <= shotgunType; i++) {
        const players = []
        for(let i = 0; i < 6; i++) {
          players.push({ isDropdownOpen: false })
        }

        const holeNumber = i + 'A'
        state.shotgunTeetimes.push({
          holeNumber,
          tags: [],
          dataDirectoryFields: [],
          players,
          isPlayerDataEntryActive: false,
          isIgnoreGeofence: false,
        })
      }
    } else if (shotgunType == 18 && state.shotgunTeetimes.length == 9) {
      for (let x = 1; x <= 9; x++) {
        const players = []
        for(let i = 0; i < 6; i++) {
          players.push({ isDropdownOpen: false })
        }
        const holeNumber = x + 9 + 'A'
        state.shotgunTeetimes.push({
          holeNumber,
          tags: [],
          dataDirectoryFields: [],
          players,
          isPlayerDataEntryActive: false,
          isIgnoreGeofence: false,
        })
      }
    } else if (shotgunType == 9 && state.shotgunTeetimes.length == 18) {
      state.shotgunTeetimes = [...state.shotgunTeetimes.slice(0, 9)]
    }
  },

  addTagToTeetime(state, { tag, teetime }) {
    if(teetime && teetime.tags && teetime.tags.length == 6) {
      const tagIndex = teetime.tags.findIndex(_tag => (_tag.id || _tag.deviceId) == tag.id)
      if(tagIndex == -1) {
        return
      }
    }

    if(teetime) {
      if(!teetime.tags) teetime.tags = []
      const tagIndex = teetime.tags.findIndex(_tag => (_tag.id || _tag.deviceId) == tag.id)
      if(tagIndex == -1) {
        teetime.tags.push(tag)
      } else {
        teetime.tags.splice(tagIndex, 1)
      }
    }
  },

  clearTeesheet(state) {
    state.shotgunTeetimes.forEach(row => {
      row.tags = []
      row.players.forEach(player => player.data = null)
      row.isBGroup = false
      row.isIgnoreGeofence = false
      row.isPlayerDataEntryActive = false
    })
    state.shotgunTeetimes = state.shotgunTeetimes.filter(shotgun => !shotgun.holeNumber.includes('B'))
  },
  
  clearTeetimeTags(state, teetimeId) {
    for(const teetime of state.shotgunByDate) {
      if(teetime.id == teetimeId) {
        console.log(teetimeId, teetime.id);
        teetime.tags = []
        break
      }
    }
  },

  createB(state, {response, teetimeId}) {
    const index = state.shotgunByDate.findIndex(item => item.id === teetimeId);
    if(index !== -1) {
      response.hole += 'B'
      state.shotgunByDate.splice(index + 1, 0, response);
    }
  },
}

export const actions = {
  clearTeetimeTags({ commit, dispatch }, teetimeId) {
    commit('clearTeetimeTags', teetimeId)
    dispatch('teetimes/assignOrRemoveTag', {
      teetimeId,
      devices: [],
    }, { root: true })
  },
  async delete({dispatch}, data) {
    try {
      const res = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/${data.date}/${data.time}`)
      dispatch('teetimes/getTeetimeSetup', null, { root: true })
      return !!res
    } catch (error) {
      return false
    }
  },
  async createB({ commit }, teetimeId) {
    try {
      const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/createGroupB/${teetimeId}`)
      commit('createB', {response, teetimeId})
    } catch (error) {
      console.log(error);
      return false
    }
    return true
  },
  addTagToTeetime({ commit, dispatch, state }, data) {
    const teetime = data.teetimeId
      ? state.shotgunByDate.find(teetime => teetime.id == data.teetimeId)
      : state.shotgunTeetimes[data.index]
    commit('addTagToTeetime', {teetime, ...data})
    
    if(data.teetimeId) {
      if(!teetime.tags) teetime.tags = []
      const tagIndex = teetime.tags.findIndex(_tag => (_tag.id || _tag.deviceId) == data.tag.id)
      const add = tagIndex !== -1
      commit('teetimes/addOrRemoveTagFromList', {add, ...data}, { root: true })
      dispatch('teetimes/assignOrRemoveTag', {
        teetimeId: data.teetimeId,
        devices: teetime.tags.map(tag => {
          return { id: tag.id || tag.deviceId }
        }),
      }, { root: true })
    }
  },
  async pullCartLocations({ commit }) {
    const baseUrl = this.$auth.$storage.getLocalStorage('baseUrl')
    const time = this.state.shotgun.selectedTime
    const type = this.state.shotgun.shotgunType

    try {
      const res = await this.$axios.$get(`${baseUrl}/shotgun/retroactive/${time}/${type}`, {
        params: {
          lastNine: JSON.stringify(this.state.shotgun.lastNine),
          startNine: this.state.shotgun.startSection,
        },
      })
      commit('clearTeesheet')
      commit('setRetroactivelyData', res)
    } catch (_) { }
    commit('setLoading', false)
  },

  async createShotgun({ commit, state }, data) {
      const type = state.shotgunType.match(/\d+/)[0]
      const goalTime = state.goalTime === ":" ? "00:00" : state.goalTime
      const payload = {
        type,
        goalTime,
        time: state.selectedTime,
        startNine: state.startSection.number,
        lastNine: state.lastNine,
        ...data,
      }
      try {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/create`
        await this.$axios.$post(url, {
          ...payload,
          ...state.shotgunRowData,
        })

        commit('setShotgunCreated', payload.time)
        return true
      } catch (error) { }
      commit('setLoading', false)
  },
  async getShotgunByDate({commit}, data) {
    commit('setShotgunByDate', [])
    const baseUrl = this.$auth.$storage.getLocalStorage('baseUrl')
    const res = await this.$axios.$get(`${baseUrl}/shotgun/getShotgunByDate/${data.date}/${data.time}`)
    commit('setShotgunByDate', res)
  }
}
