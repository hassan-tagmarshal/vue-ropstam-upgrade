import { ref } from 'vue'

export const state = () => ({
  isSecondary: false,
  isTertiary: false,
  geoFenceData: ref([]),
  interventionsData: ref([]),
  messageData: ref([]),
  checkInData: ref([]),
  fixInformation: ref([]),
  paceDisruptor: null,
  trackMapSwitch: {
    primary: true,
    secondary: true,
    tertiary: true,
  },
  roundId: '',
  trackMapData:  ref([]),
})
export const getters = {
  //-------------GET NOTIFICATION----------
  getNotificationData(state) {
    return state.trackMapData[1]?.notifications
  },
  //-------------GET ROUND ID----------
  getRoundId(state) {
    return state.roundId
  },
  //-------------GET GEOFENCE DATA------------------
  getGeoFenceData(state) {
    return state.geoFenceData
  },
  //-------------GET INTERVENTIONS DATA------------------
  getInterventionsData(state) {
    return state.interventionsData
  },

  //-------------GET 2WAY MESSAGE DATA------------------
  getMessageData(state) {
    return state.messageData
  },
  //-------------GET CHECKIN DATA------------------
  getCheckInData(state) {
    return state.checkInData
  },
  //-------------GET TRACKMAP SWITCH----------------
  getTrackmapSwitch(state) {
    return state.trackMapSwitch
  },
  //-------------GET FIX INFORMATION----------------
  getFixInformation(state) {
    return state.fixInformation
  },
  getPaceDisruptorInformation(state) {
    return state.paceDisruptor
  },
  //-------------GET IsSecondary--------------------
  getIsSecondary(state) {
    return state.isSecondary
  },
  //-------------GET IsTertiary--------------------
  getIsTertiary(state) {
    return state.isTertiary
  },
}
export const mutations = {
  //--------------COMMIt ROUND ID----------------
  setRoundId(state, data) {
    state.roundId = data
  },
  //-------------COMMIt GEOFENCE DATA--------------
  setGeoFenceData(state, data) {
    state.geoFenceData = data
  },
  //-------------COMMIt INTERVENTIONS DATA-----------------
  setInterventionsData(state, data) {
    state.interventionsData = data
  },
  //-------------COMMIt TRACKMAP NOTIFICATION DATA-----------------

  setMutateNotification(state, data) {
    state.trackMapData = data
  },

  //-------------COMMIt 2WAY MESSAGE DATA-----------------
  setMessageData(state, data) {
    state.messageData = data
  },
  //-------------COMMIt CHECKIN DATA----------------
  setCheckInData(state, data) {
    state.checkInData = data
  },
  //-------------COMMIt TRACKMAP SWITCH------------
  setTrackmapSwitch(state, data) {
    state.trackMapSwitch = data
  },
  //-------------SET FIX INFORMATION---------------
  setFixInformation(state, data) {
    state.fixInformation = data
  },
  setPaceDisruptor(state, data) {
    state.paceDisruptor = data
  },
  //-------------SET IsPRIMARY DATA-----------------
  setIsSecondary(state, data) {
    state.isSecondary = data
  }, //-------------SET IsTERTIARY-----------------
  setIsTertiary(state, data) {
    state.isTertiary = data
  },
}
export const actions = {
  async fetchNotification({ commit }, roundID) {
    try {
      const response = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/mainTrackmap/${roundID}`,
      )
      await commit('setMutateNotification', response)
      return response
    } catch (error) {
      console.error('axios error:>')
    }
  },

  //----------------GET GEOFENCE DATA------------------
  async getGeoFenceData({ commit }, data) {
    try {
      let response = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/getGeofenceBreachById/${data}`,
      )
      await commit('setGeoFenceData', response)
    } catch (error) {
      console.error('axios error:>')
    }
  },
  setGeofenceBreachData({ commit }, data) {
    commit('setGeoFenceData', data);
  },
  //------------------GET INTERVENTIONS DATA-------------------
  async getMarshalNoteById({ commit }, data) {
    try {
      let response = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/getMarshalNoteById/${data}`,
      )
      if (response.type == 'intervention') {
        await commit('setInterventionsData', response)
      } else if (response.type == 'check-in') {
        await commit('setCheckInData', response)
      }
    } catch (error) {}
  },
  setInterventionsData({ commit }, data) {
    commit('setInterventionsData', data)
  },
  setCheckInData({ commit }, data) {
    commit('setCheckInData', data)
  },

  //------------------GET Message DATA (Today's messages)-------------------
  async getMessageById({ commit }, data) {
    let id = data ? data : ''
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/getMessageById/${id}`,
      )
      await commit('setMessageData', res)
    } catch (error) {
      if (error.response && error.response.status === 404) {
        // No messages for today
        await commit('setMessageData', [])
      }
    }
  },
  setMessageData({ commit }, data) {
    commit('setMessageData', data)
  },
  //----------------GET FIX INFO BY ID--------------------------
  async getFixInformationData({ commit }, data) {
    let id = data ? data.id : ''
    let roundId = data ? data.roundId : ''
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/getFixInformationById/${roundId}/${id}`,
      )
      await commit('setFixInformation', res)
    } catch (error) {
      console.log('Error')
    }
  },
  //-----------------GET PACE DISRUPTOR-------------------------
  async getPaceDisruptorData({ commit }, data) {
    let id = data ? data.id : ''
    let roundId = data ? data.roundId : ''
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/paceDisruptors/${roundId}/${id}`,
      )
      await commit('setPaceDisruptor', res)
      return res
    } catch (error) {
      throw error
    }
  },
  setFixInformation({ commit }, data) {
    commit('setFixInformation', data)
  },
  //-----------------SET SWITCH STATUS---------------------------
  async setSwitchStatus({ commit, state }, data) {
    let trackMapSwitch = {
      primary: state.trackMapSwitch.primary,
      secondary: state.trackMapSwitch.secondary,
      tertiary: state.trackMapSwitch.tertiary,
    }
    if (data == 'primary') {
      trackMapSwitch.primary
        ? (trackMapSwitch.primary = false)
        : (trackMapSwitch.primary = true)
    } else if (data == 'secondary') {
      trackMapSwitch.secondary
        ? (trackMapSwitch.secondary = false)
        : (trackMapSwitch.secondary = true)
    } else if (data == 'tertiary') {
      trackMapSwitch.tertiary
        ? (trackMapSwitch.tertiary = false)
        : (trackMapSwitch.tertiary = true)
    }
    await commit('setTrackmapSwitch', trackMapSwitch)
  },
  //-----------------SHARE ROUND INFO---------------------
  async shareRoundInfo({}, data) {
    try {
      return await this.$axios.$post(
        `${this.$auth.$storage.getLocalStorage('baseUrl')}${data.url}`,
        {
          roundId: data.roundId,
          emails: data.emails,
          url: data.domain,
        }
      )
    } catch (error) {
      return error
    }
  },
  //---------------SET TAGS CHECK--------------------
  setTrackMapData({ commit }, data) {
    if (data[2] != undefined) {
      commit('setIsSecondary', true)
    }
    if (data[3] != undefined) {
      commit('setIsTertiary', true)
    }
  },
}
