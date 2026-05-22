export const state = () => ({
  openDeviceTracker: false,
  playerDevices: null,
  marshalDevices: null,
  superintendentDevices: null,
  FBDevices: null,
  fixInformation: null,
  selectedDateRange: null,
  selectedRound: null,
})
export const getters = {
  //-------------GET SELECTED ROUND-----------
  getSelectedRound(state) {
    return state.selectedRound
  },
  //-------------GET SELECTED DATE-----------
  getSelectedDateRange(state) {
    // console.log('getSelectedDateRange', state)
    return state.selectedDateRange
  },
  //-------------GET PLAYER DEVICES-----------
  getPlayerDevices(state) {
    return state.playerDevices
  },
  //-------------GET MARSHAL DEVICES-----------
  getMarshalDevices(state) {
    return state.marshalDevices
  },
  //-------------GET SUPERINTENDENT DEVICES-----------
  getSuperintendentDevices(state) {
    return state.superintendentDevices
  },
  //-------------GET FB DEVICES-----------
  getFBDevices(state) {
    return state.FBDevices
  },
  //-------------GET FB DEVICES-----------
  getFixInformation(state) {
    return state.fixInformation
  },
  //-------------GET OPEN DEVICETRACEKER
  getOpenDeviceTracker(state) {
    return state.openDeviceTracker
  },
}
export const mutations = {
  //-------------COMMIT SELECTED ROUND--------------
  commitSelectedRound(state, data) {
    state.selectedRound = null
    state.selectedRound = data
  },
  //-------------COMMIT DATE RANGE--------------
  commitDateRange(state, data) {
    console.log('commitDateRange', data)
    state.selectedDateRange = null
    state.selectedDateRange = data
  },
  //-------------COMMIT TRACK DEVICES--------------
  commitPlayerDevices(state, data) {
    state.playerDevices = null
    state.playerDevices = data
  },
  //-------------COMMIT Marshal DEVICES--------------
  commitMarshalDevices(state, data) {
    state.marshalDevices = null
    state.marshalDevices = data
  },
  //-------------COMMIT SUPERINTENDENT DEVICES--------------
  commitSuperintendentDevices(state, data) {
    state.superintendentDevices = null
    state.superintendentDevices = data
  },
  //-------------COMMIT FB DEVICES--------------
  commitFBDevices(state, data) {
    state.FBDevices = null
    state.FBDevices = data
  },
  //-------------COMMIT FIXINFORMATION--------------
  commitFixInformation(state, data) {
    state.fixInformation = null
    state.fixInformation = data
  },
  //-------------COMMIT DEVICE TRACKER--------------
  commitOpenDeviceTracker(state, data) {
    state.openDeviceTracker = data
  },
}
export const actions = {
  //-------------SET TRACK DEVICES---------------
  async setTrackDevices({ commit }, payLoad) {
    const { data, type } = payLoad
    if (type == 'players') {
      await commit('commitPlayerDevices', data)
    } else if (type == 'marshals') {
      await commit('commitMarshalDevices', data)
    } else if (type == 'fb') {
      await commit('commitFBDevices', data)
    } else if (type == 'superintendent') {
      await commit('commitSuperintendentDevices', data)
    }
  },
  //----------------GET FIX INFO BY ID--------------------------
  async getFixInformationData({ commit }, id) {
    await commit('commitFixInformation', null)
    try {
      let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/device/trackerGetFixById/` + id + ``)
      await commit('commitFixInformation', res)
    } catch (err) {}
  },
  //----------------SET DEVICE TRACKER--------------------------
  async setOpenDeviceTracker({ commit }, data) {
    await commit('commitOpenDeviceTracker', data)
  },
  //----------------SET DATE RANGE--------------------------
  async setDateRange({ commit }, data) {
    console.log('Store-setDateRange>>>', data)
    const { startTime, endTime, ...dateRangeData } = data
    const payload = {
      ...dateRangeData,
      startTime,
      endTime,
    }
    await commit('commitDateRange', payload)
  },
  //---------------SET SELECTED ROUND--------------------
  async setSelectedRound({ commit }, data) {
    await commit('commitSelectedRound', data)
  },
}
