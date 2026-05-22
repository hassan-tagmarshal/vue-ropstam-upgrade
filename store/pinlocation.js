export const state = () => ({
  pinLocation: [],
  allTemplates: [],
  fetchingPins: false,
});

export const getters = {
  getPinLocation: (state) => state.pinLocation,
  getTemplatesData: (state) => state.allTemplates,
  getFetichingPins: (state) => state.fetchingPins,
};

export const mutations = {
  setPinLocation(state, data) {
    state.pinLocation = data;
  },
  setGettingAllTemplates(state, data) {
    state.allTemplates = data;
  },
  setRemoveTemplate(state, templateId) {
    const index = state.allTemplates.data.findIndex(template => template.id === templateId)
    if (index !== -1) {
      state.allTemplates.data.splice(index, 1)
    }
  },
  setFetchingPins(state, value) {
    state.fetchingPins = value;
  },
  
};

export const actions = {
  async fetchCurrentPins({ commit }) {
    commit("setFetchingPins", true);
    const url = `${this.$auth.$storage.getLocalStorage(
      "baseUrl"
    )}/pinlocations`;
    try {
      const response = await this.$axios.$get(url);
      commit("setPinLocation", response.holes);
    } catch (error) {
      throw error;
    } finally {
      commit("setFetchingPins", false);
    }
  },
  async fetchAllTemplates({ commit }) {
    const url = `${this.$auth.$storage.getLocalStorage(
      "baseUrl"
    )}/pinlocations/templates`;
    try {
      const response = await this.$axios.$get(url);
      commit("setGettingAllTemplates", response.data);
    } catch (error) {
      throw error;
    }
  },
  async removeTemplate({ commit }, templateId) {
    commit("setRemoveTemplate", templateId);
  },
};
