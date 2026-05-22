export const state = () => ({
  replayData: {},
  isLoading: false,
});

export const getters = {
  getIsLoading: (state) => state.isLoading,
  getReplayData: (state) => state.replayData,
};

export const mutations = {
  setIsLoading(state, data) {
    state.isLoading = data;
  },
  setReplayData(state, data) {
    state.replayData = data;
  },
};

export const actions = {
  async getReplayData({ commit }, data) {
    commit("setIsLoading", true);
    const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/rounds`;

    const params = {
      startDate: data.startDate,
      endDate: data.endDate,
      page: data.page,
      records: data.records,
      sort: "startTime+asc,tag+desc",
    };

    try {
      const response = await this.$axios.$get(url, { params });
      commit("setReplayData", response);
    } catch (error) {
      throw error;
    } finally {
      commit("setIsLoading", false);
    }
  },
};
