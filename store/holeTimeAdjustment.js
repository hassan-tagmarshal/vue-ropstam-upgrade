export const state = () => ({
  //Tournaments Section
  tournaments: null,
  loading: false,
  tournamentsTimeTemplates: null,
  //Tournaments Section End
  templates: null,
  courseHoles: null,
});

export const getters = {
  loading: (state) => state.loading,

  getTournaments: (state) => state.tournaments?.tournaments,
  getTimeTemplates: (state) => state.tournamentsTimeTemplates?.templates,
  getTempates: (state) => state.templates?.templates,
  getCourseHoles: (state) => state.courseHoles,
};

export const actions = {
  //Tournaments Section
  async fetchTournaments(
    { commit },
    { pageNumber, recordsPerPage, sortColumn, sortOrder }
  ) {
    try {
      commit("setLoading", true);
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/holetimes/tournaments?page=${pageNumber}&records=${recordsPerPage}&sort=${sortColumn}+${sortOrder}`
      );
      commit("setTournaments", res);
      commit("setLoading", false);
      return res;
    } catch (e) {
      console.error(e);
    }
  },
  async fetchTimeTemplates({ commit }) {
    try {
      commit("setLoading", true);
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/holetimes/setup`
      );
      commit("setTimeTemplates", res);
      commit("setLoading", false);
    } catch (e) {
      console.error(e);
    }
  },
  async assignTemplateToTournament(_, { id, templateId }) {
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/holetimes/templates/assign/${id}/${templateId}`
      );
      return res;
    } catch (e) {
      console.error(e);
      throw e
    }
  },
  async assignTimezoneToTournament(_, { id, timezone }) {
    try {
      const res = await this.$axios.$patch(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/holetimes/tournament/assignTimezone/${id}`,
        { timezone }
      );
      console.log("Assign Timezone Response :", res);
      return res;
    } catch (e) {
      throw e
    }
  },
  async assignTournament(_, { id, timezone, templateId }) {
    try {
      const res = await this.$axios.$patch(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/holetimes/tournaments/${id}`,
        { timezone, templateId }
      );
      return res;
    } catch (e) {
      console.error(e);
      throw e
    }
  },

  async assignTimezone(_, { id, timezone }) {
    try {
      const res = await this.$axios.$patch(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/holetimes/tournament/assignTimezone/${id}`,
        { timezone, }
      );
      return res;
    } catch (e) {
      console.error(e);
    }
  },

  //Tournaments Section End
  //Template Section
  async fetchTemplates(
    { commit },
    { pageNumber, recordsPerPage, sortColumn = '', sortOrder = '' }
  ) {
    try {
      commit("setLoading", true);
      const sortQuery = sortColumn && sortOrder ? `&sort=${sortColumn}+${sortOrder}` : '';
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/holetimes/templates?page=${pageNumber}&records=${recordsPerPage}${sortQuery}`
      );
      commit("setTemplates", res);
      commit("setLoading", false);
      return res;
    } catch (e) {
      console.error(e);
    }
  },
  //Template Creation
  async fetchCourseHoles({ commit }) {
    try {
      commit("setLoading", true);
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/holetimes/holes`
      );
      commit("setCourseHoles", res);
      console.log("Course Holes :", res);
      commit("setLoading", false);
      return res;
    } catch (e) {
      console.error(e);
    }
  },
};
export const mutations = {
  setLoading(state, status) {
    state.loading = status;
  },
  //Tournaments Section
  setTournaments(state, data) {
    state.tournaments = data;
  },
  setTimeTemplates(state, data) {
    state.tournamentsTimeTemplates = data;
  },
  //Tournaments Section End
  setTemplates(state, data) {
    state.templates = data;
  },
  //Course Holes
  setCourseHoles(state, data) {
    state.courseHoles = data;
  },
};
