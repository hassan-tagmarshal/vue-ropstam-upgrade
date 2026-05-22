export const state = () => ({
  settings: {
    alwaysOn: false,
    paceThreshold: 10,
    positionThreshold: 10,
    ignoreLast3Holes: true,
    disableAutomatedMessaging: false,
    starterGapThreshold: 10,
  },
  activeTimeDays: [],
  isLoading: false,
  error: null
})

export const getters = {
  getSettings: state => state.settings,
  getIsLoading: state => state.isLoading,
  getError: state => state.error,
  getActiveTimeDays: state => state.activeTimeDays
}

export const mutations = {
  SET_SETTINGS(state, settings) {
    state.settings = { ...state.settings, ...settings }
  },
  SET_ACTIVE_TIME_DAYS(state, days) {
    state.activeTimeDays = days
  },
  SET_PACE_THRESHOLD(state, value) {
    state.settings.paceThreshold = value
  },
  SET_POSITION_THRESHOLD(state, value) {
    state.settings.positionThreshold = value
  },
  SET_IGNORE_LAST_3_HOLES(state, value) {
    state.settings.ignoreLast3Holes = value
  },
  SET_DISABLE_AUTOMATED_MESSAGING(state, value) {
    state.settings.disableAutomatedMessaging = value
  },
  SET_STARTER_GAP(state, value) {
    state.settings.starterGapThreshold = value
  },
  SET_LOADING(state, isLoading) {
    state.isLoading = isLoading
  },
  SET_ERROR(state, error) {
    state.error = error
  }
}

export const actions = {
  setActiveTimeDays({ commit }, days) {
    commit('SET_ACTIVE_TIME_DAYS', days)
  },
  async loadSettings({ commit, dispatch }) {
    try {
      commit('SET_LOADING', true)
      
      try {
        dispatch('getActiveTimes')
        const { data } = await this.$axios.get(`${this.$auth.$storage.getLocalStorage("baseUrl")}/pacedisruptors/settings`)
        
        const mappedSettings = {
          paceThreshold: data.scheduleTimeThreshold,
          positionThreshold: data.positionalGapThreshold,
          ignoreLast3Holes: data.ignoreLastThree,
          disableAutomatedMessaging: data.disableAutomatedMessaging,
          starterGapThreshold: data.starterGapThreshold || 10,
        }
        
        commit('SET_SETTINGS', mappedSettings)
        
        localStorage.setItem('paceDisruptorsSettings', JSON.stringify(mappedSettings))
        
        return mappedSettings
      } catch (apiError) {
        console.warn('Could not fetch settings from API, trying localStorage:', apiError)
        
        const savedSettings = localStorage.getItem('paceDisruptorsSettings')
        if (savedSettings) {
          commit('SET_SETTINGS', JSON.parse(savedSettings))
          return JSON.parse(savedSettings)
        }
      }
    } catch (error) {
      console.error('Error loading pace disruptors settings:', error)
      commit('SET_ERROR', error.message || 'Failed to load settings')
    } finally {
      commit('SET_LOADING', false)
    }
  },

  updateSetting({ commit }, { key, value }) {
    switch (key) {
      case 'paceThreshold':
        commit('SET_PACE_THRESHOLD', value)
        break
      case 'positionThreshold':
        commit('SET_POSITION_THRESHOLD', value)
        break
      case 'ignoreLast3Holes':
        commit('SET_IGNORE_LAST_3_HOLES', value)
        break
      case 'disableAutomatedMessaging':
        commit('SET_DISABLE_AUTOMATED_MESSAGING', value)
        break
      case 'starterGapThreshold':
        commit('SET_STARTER_GAP', value)
        break
      default:
        console.warn(`Unknown setting key: ${key}`)
        return
    }
  
  },
  async saveSettings({ commit, state }, settings = null) {
    try {
      commit('SET_LOADING', true)
      
      const settingsToSave = settings || state.settings
      
      // Map store settings to API format
      const apiPayload = {
        scheduleTimeThreshold: settingsToSave.paceThreshold,
        positionalGapThreshold: settingsToSave.positionThreshold,
        ignoreLastThree: settingsToSave.ignoreLast3Holes,
        disableAutomatedMessaging: settingsToSave.disableAutomatedMessaging,
        starterGapThreshold: settingsToSave.starterGapThreshold,
      }
      
      try {
        // Save to API using PATCH endpoint
        const response = await this.$axios.patch(`${this.$auth.$storage.getLocalStorage("baseUrl")}/pacedisruptors/settings`, apiPayload)
        
        // Save to localStorage as backup
        localStorage.setItem('paceDisruptorsSettings', JSON.stringify(settingsToSave))
        
        // Update state with new settings
        if (settings) {
          commit('SET_SETTINGS', settings)
        }
        
        // Show success toast message if available
        if (this.$toast) {
          this.$toast.success('Your pace disruptors settings have been updated.')
        }
        
        return { success: true, message: 'Your pace disruptors settings have been updated.' }
      } catch (apiError) {
        console.error('Error saving to API:', apiError)
        
        // Still save to localStorage even if API fails
        localStorage.setItem('paceDisruptorsSettings', JSON.stringify(settingsToSave))
        
        // Update state with new settings
        if (settings) {
          commit('SET_SETTINGS', settings)
        }
        
        // Show error toast message if available
        if (this.$toast) {
          this.$toast.error('Failed to update settings on server. Changes saved locally.')
        }
        
        return { success: false, error: apiError.message, fallbackSuccess: true }
      }
    } catch (error) {
      console.error('Error saving pace disruptors settings:', error)
      commit('SET_ERROR', error.message || 'Failed to save settings')
      
      // Show error toast message if available
      if (this.$toast) {
        this.$toast.error('Failed to save settings: ' + (error.message || 'Unknown error'))
      }
      
      return { success: false, error: error.message }
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
   async getActiveTimes({ commit }) { 
    try {
      const response = await this.$axios.get(`${this.$auth.$storage.getLocalStorage("baseUrl") }/pacedisruptors/activetimedays`);
      console.log('Active Time Days response:', response);
      commit('SET_ACTIVE_TIME_DAYS', response.data.activeTimeDays)
    } catch (error) {
      console.error('Error getting active time settings:', error)
      return null
    }
  },

  async saveActiveTime({ commit, state }) {
    try {
      const response = await this.$axios.patch(`${this.$auth.$storage.getLocalStorage("baseUrl")}/pacedisruptors/activetimedays`, state.activeTimeDays);
      return { 
        success: true, 
        data: response.data, 
        message: response.data.message || 'Active time settings saved successfully.' 
      }
    } catch (error) {
      console.error('Error saving active time settings:', error)
      const errorMsg = error.response?.data?.message || error.message || 'Failed to save active time settings'
      commit('SET_ERROR', errorMsg)
      return { success: false, error: errorMsg }
    }
  },
}
