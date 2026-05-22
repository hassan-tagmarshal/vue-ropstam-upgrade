export const state = () => ({
  devices: [],
  holes: [],
  page: 1,
  records: 10,
  totalRecords: 0,
  searchString: "",
  sort: "tag+asc",
  isLoading: false,
  wintagLive: [],
  wintagLiveLoading: false,
  wintagLiveHoleInfo: {
    windSpeed: [],
    holeMap: null
  },
  wintagLiveHoleInfoLoading: false
});

export const getters = {
  getDevices(state) {
    return state.devices;
  },
  getHoles(state) {
    return state.holes;
  },
  getWintagLive(state) {
    return state.wintagLive;
  },
  getWintagLiveHoleInfo(state) {
    return state.wintagLiveHoleInfo;
  },
  getPage(state) {
    return state.page;
  },
  getRecords(state) {
    return state.records;
  },
  getSearchString(state) {
    return state.searchString;
  },
  getSort(state) {
    return state.sort;
  },
  getTotalRecords(state) {
    return state.totalRecords;
  },
  isLoading(state) {
    return state.isLoading;
  },
  getWintagLiveLoading(state) {
    return state.wintagLiveLoading;
  },
  getWintagLiveHoleInfoLoading(state) {
    return state.wintagLiveHoleInfoLoading;
  } 
};
export const mutations = {
  setDevices(state, data) {
    state.devices = data;
  },
  setHoles(state, data) {
    state.holes = data;
  },
   setWintagLive(state, data) {
    state.wintagLive = data;
  },
  setWintagLiveHoleInfo(state, data) {
    state.wintagLiveHoleInfo = data;
  },
  setPage(state, data) {
    state.page = data;
  },
  setRecords(state, data) {
    state.records = data;
  },
  setSearchString(state, data) {
    state.searchString = data;
  },
  setSort(state, data) {
    state.sort = data;
  },
  setIsLoading(state, data) {
    state.isLoading = data;
  },
  setTotalRecords(state, data) {
    state.totalRecords = data;
  },
  setWintagLiveLoading(state, data) {
    state.wintagLiveLoading = data;
  },
  setWintagLiveHoleInfoLoading(state, data) {
    state.wintagLiveHoleInfoLoading = data;
  }
};

export const actions = {
  async fetchDevices({ state, commit }) {
    try {
      commit("setIsLoading", true);
      const response = await this.$axios.get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/windtag/devices?page=${state.page}&records=${
          state.records
        }&searchString=${state.searchString}&sort=${state.sort}`
      );
      commit("setDevices", response.data.devices);
      commit("setTotalRecords", response.data.totalRecords);
    } catch (err) {
      console.error;
    } finally {
      commit("setIsLoading", false);
    }
  },

  async fetchHoles({ state, commit }) {
    try {
      commit("setIsLoading", true);
      const response = await this.$axios.get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/windtag/holes?page=${
          state.page
        }&records=${state.records}&sort=${state.sort}`
      );
      commit("setHoles", response.data.holes);
      commit("setTotalRecords", response.data.totalRecords);
    } catch (err) {
      console.error;
    } finally {
      commit("setIsLoading", false);
    }
  },

  async fetchWintagLive({ commit }) {
    try {
      commit("setWintagLiveLoading", true);
      const response = await this.$axios.get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/windtag/windtagLive`
      );
      commit("setWintagLive", response.data);
    } catch (err) {
      console.error;
    } finally {
      commit("setWintagLiveLoading", false);
    }
  },
  
  async fetchHoleInfo({ commit }, data) {
    try {
      commit("setWintagLiveHoleInfoLoading", true);
      const response = await this.$axios.get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/windtag/holeInfo?holeNumber=${data.holeNumber}&holeColour=${data.holeColour}`
      );
      commit("setWintagLiveHoleInfo", response.data);
    } catch (err) {
      console.error;
      commit("setWintagLiveHoleInfo", {
        windSpeed: [],
        holeMap: null
      });
      return err.data.response.message;
    } finally {
      commit("setWintagLiveHoleInfoLoading", false);
    }
  },

  updateDeviceAssignment({ state, commit }, { tag, assignment }) {
    const devices = state.devices;
    commit(
      "setDevices",
      devices.map((device) =>
        device.tag === tag ? { ...device, assignment } : device
      )
    );
  },
};
