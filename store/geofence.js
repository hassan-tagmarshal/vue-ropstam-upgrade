export const state = () => ({
  properties: null,
  updatedProperties: null,
  coordinates: null,
  isAddGeofence: null,
  groupColor: null,
  groupId: null,
  geofenceColor: null,
  editGeofence: null,
  activeTimePreset: null,
  latestGoefence: null,
  latestGoefenceId: null,
  geofenceGroups: [],
  geofenceStatus: {
    status: null,
    id: null
  },
  groupStatus: {
    status: null,
    id: null
  },
  groupVisibleStatus: {
    status: null,
    id: null
  },
  cancelEditFlag: null,
  hardwareSettings: null,
})
export const getters = {
  //-------------GET LATEST GEOFENCE-----------
  getLatestGoefence(state) {
    return state.latestGoefence
  },
  getGeofenceGroups(state) {
    return state.geofenceGroups
  },
  //-------------GET ACTIVETIME PRESET-----------
  getActiveTimePreset(state) {
    return state.activeTimePreset
  },
  //-------------GET UPDATED PROPERTIES-----------
  getUpdatedProperties(state) {
    return state.updatedProperties
  },
  //-------------GET EDITGEOFENCE-----------
  getEditGeofence(state) {
    return state.editGeofence
  },
  //-------------GET GEOFENCE COLOR-----------
  getGeofenceColor(state) {
    return state.geofenceColor
  },
  //-------------GET GROUP ID-----------
  getGroupId(state) {
    return state.groupId
  },
  //-------------GET GROUP COLOR-----------
  getGroupColor(state) {
    return state.groupColor
  },
  //-------------GET GEOFENCE-----------
  getisAddGeofence(state) {
    return state.isAddGeofence
  },
  //-------------GET SELECTED DATE-----------
  getProperties(state) {
    return state.properties
  },
  //-------------GET COORDINATES-----------
  getCoordinates(state) {
    return state.coordinates
  },
  getEditCancel: (state) => state.cancelEditFlag,
  getGeofenceStatus: (state) => state.geofenceStatus,
  getGroupStatus: (state) => state.groupStatus,
  getGroupVisibleStatus: (state) => state.groupVisibleStatus,
  getLatestGoefenceId: (state) => state.latestGoefenceId,
  getHardwareSettings: (state) => state.hardwareSettings
}
export const mutations = {
  //-------------COMMIT LATEST GOEFENCE--------------
  commitLatestGoefence(state, data) {
    state.latestGoefence = data
  },
  commitGeofenceGroups(state, data) {
    state.geofenceGroups = data
  },
  //-------------COMMIT ACTIVE TIME PRESET--------------
  commitActiveTimePreset(state, data) {
    state.activeTimePreset = data
  },
  //-------------COMMIT UPDATED PROPERTIES--------------
  commitUpdatedProperties(state, data) {
    state.updatedProperties = null
    state.updatedProperties = data
  },
  //-------------COMMIT GEOFENCE EDIT--------------
  commitGeofenceEdit(state, data) {
    state.editGeofence = data
  },
  //-------------COMMIT GEOFENCE COLOR--------------
  commitGeofenceColor(state, data) {
    state.geofenceColor = null
    state.geofenceColor = data
  },
  //-------------COMMIT GROUP ID--------------
  commitGroupId(state, data) {
    state.groupId = null
    state.groupId = data
  },
  //-------------COMMIT GROUP COLOR--------------
  commitGroupColor(state, data) {
    state.groupColor = null
    state.groupColor = data
  },
  //-------------COMMIT ISADDGEOFENCE--------------
  commitIsAddGeofence(state, data) {
    state.isAddGeofence = null
    state.isAddGeofence = data
  },
  //-------------COMMIT DATE RANGE--------------
  commitProperties(state, data) {
    state.properties = null
    state.properties = data
  },
  //-------------COMMIT COORDINATES--------------
  commitCoordinates(state, data) {
    state.coordinates = null
    state.coordinates = data
  },
  SetGeofenceStatus(state, payload) {
    state.geofenceStatus.status = payload.status;
    state.geofenceStatus.id = payload.id
  },
  SetGroupStatus(state, payload) {
    state.groupStatus.status = payload.status;
    state.groupStatus.id = payload.id
  },
  SetGroupVisibleStatus(state, payload) {
    state.groupVisibleStatus.status = payload.status;
    state.groupVisibleStatus.id = payload.id
  },
  SetlatestGoefenceId(state, payload) {
    state.latestGoefenceId = payload
  },
  setEditCancel(state, payload) {
    state.cancelEditFlag = payload
  },
  setHardwareSettings(state, payload) {
    state.hardwareSettings = payload
  },
}
export const actions = {

  setGeofenceGroups({ commit }, data) {
    commit('commitGeofenceGroups', data)
  },
  //----------------SET UPDATED PROPERTIES-----------------------
  async setUpdatedProperties({ commit }, data) {
    await commit('commitUpdatedProperties', data)
  },
  //----------------SET GEOFENCE EDIT--------------------------
  async setGeofenceEdit({ commit }, data) {
    console.log('setGeofenceEdit', data)
    await commit('commitGeofenceEdit', data)
  },
  //----------------SET GEOFENCE COLOR--------------------------
  async setGeofenceColor({ commit }, data) {
    await commit('commitGeofenceColor', data)
  },
  //----------------SET GROUPID--------------------------
  async setGroupId({ commit }, data) {
    await commit('commitGroupId', data)
  },
  //----------------SET PROPERTIES--------------------------
  async setProperties({ commit }, data) {

    await commit('commitProperties', data)
  },
  //----------------SET COORDINATES--------------------------
  async setCoordinates({ commit }, data) {
    await commit('commitCoordinates', data)
  },
  //----------------SET ISGEOFENCE--------------------------
  async setIsAddGeofence({ commit }, data) {
    await commit('commitIsAddGeofence', data)
  },
  //----------------SET GROUP COLOR--------------------------
  async setGroupColor({ commit }, data) {
    await commit('commitGroupColor', data)
  },
  //----------------SET ACTIVE TIME PRESET-------------------
  async setActiveTimePreset({ commit }, data) {
    await commit('commitActiveTimePreset', data)
  },
  //----------------SET LATEST GEOFENCE-------------------
  async setLatestGeofence({ commit }, data) {
    await commit('commitLatestGoefence', data)
  },
  async updateGeofenceStatus({ commit, state }, payload) {
    commit('SetGeofenceStatus', payload)
  },
  async updateGroupStatus({ commit, state }, payload) {
    commit('SetGroupStatus', payload)
  },
  async updateGroupVisibleStatus({ commit }, payload) {
    commit('SetGroupVisibleStatus', payload)
  },
  async latestGeofenceId ({ commit, state }, payload) {
    commit('SetlatestGoefenceId', payload)
  },
  editCancel ({ commit }, payload) {
    commit('setEditCancel', payload)
  },
  updateHardwareSettings ({ commit }, payload) {
    commit('setHardwareSettings', payload)
  },
}
