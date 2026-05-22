export const state = () => ({
  tvSettings: {},
  playingGroups: [],
  widgetDailyInfo: {},
  isLoadingSettings: false,
  isUpdatingSettings: false,
});

export const getters = {
  getTvSettings: (state) => state.tvSettings,
  isLoadingSettings: (state) => state.isLoadingSettings,
  isUpdatingSettings: (state) => state.isUpdatingSettings,
};

export const mutations = {
  setIsLoadingSettings(state, loading) {
    state.isLoadingSettings = loading;
  },
  setIsUpdatingSettings(state, updating) {
    state.isUpdatingSettings = updating;
  },
  setTvSettings(state, settings) {
    state.tvSettings = settings;
  },
  setPlayingGroups(state, groups) {
    state.playingGroups = groups;
  },
  setWidgetDailyInfo(state, info) {
    state.widgetDailyInfo = info;
  },
  deleteImageFromState(state, imageName) {
    if (state.tvSettings.advertMediaNames) {
      state.tvSettings.advertMediaNames = state.tvSettings.advertMediaNames.filter(
        (img) => img.imageName !== imageName
      );
    }
    if (state.tvSettings.backgroundMediaNames) {
      state.tvSettings.backgroundMediaNames = state.tvSettings.backgroundMediaNames.filter(
        (img) => img.imageName !== imageName
      );
    }
  }
};

export const actions = {
  async fetchTvSettings({ commit }) {
    commit("setIsLoadingSettings", true);
    const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/tvPage`;

    try {
      const response = await this.$axios.$get(url);
      commit("setTvSettings", response);
    }
    catch (error) {
      throw error.response.data.message ?? "Failed to fetch TV settings";
    }
    finally {
      commit("setIsLoadingSettings", false);
    }
  },

  async updateTvSettings({ commit, state }, payload) {
    commit("setIsUpdatingSettings", true);
    const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/tvPage`;

    try {
      const res = await this.$axios.$patch(url, payload);
      commit("setTvSettings", { ...state.tvSettings, ...res.data });
      return { status: 200, message: res.message };
    }
    catch (error) {
      throw error.response.data.message ?? "Failed to update TV settings.";
    }
    finally {
      commit("setIsUpdatingSettings", false);
    }
  },

  async deleteImage({ commit }, data) {
    const courseId = this.$auth.$storage.getLocalStorage("user").course_id;
    const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/tvPage/${courseId}`;

    try {
      const res = await this.$axios.$delete(url, { data });
      commit("deleteImageFromState", data[0]);
      return res;
    }
    catch (error) {
      throw error.response.data.message ?? "Failed to delete image.";
    }
  },

  async mediaUpload({}, payload) {
    const courseId = this.$auth.$storage.getLocalStorage("user").course_id;
    let token = this.$auth.$storage.getLocalStorage("userToken");
    const url = `/courses/${courseId}/media-upload`;

    try {
      return await this.$axios.$post(url, payload, {
        headers: {
          UserToken: token
        }
      });
    }
    catch (error) {
      throw error.response.data.message ?? 'Media upload failed, please try again later.';
    }
  },

  async fetchWidgetDailyInfo({ commit }) {
    const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/widgetDailyInfo`;
    try {
      const response = await this.$axios.$get(url);
      commit("setWidgetDailyInfo", response);
    }
    catch (error) {
      throw error.response.data.message ?? "Failed to fetch widget daily info";
    }
  },

  async fetchPlayingGroups({ commit }) {
    const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/tvPage/playingGroups`;
    try {
      const response = await this.$axios.$get(url, { params: { page: 1, perPage: 50 } });
      commit("setPlayingGroups", response);
    }
    catch (error) {
      throw error.response.data.message ?? "Failed to fetch playing groups";
    }
  },
};
