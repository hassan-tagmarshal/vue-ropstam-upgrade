export const state = () => ({
  items: [],
  loading: false,
  groupsData: [],
  // groupsIds: [],
  allModifiers: [],
  setup: [],
  setCurrency: "",
  freshItem: null,
});

export const getters = {
  getItems: (state) => state.items,
  loading: (state) => state.loading,
  groupsData: (state) => state.groupsData,
  // groupsIds: (state) => state.groupsIds,
  allModifiers: (state) => state.allModifiers,
  getCurrency: (state) => state.setCurrency,
  getSetup: (state) => state.setup,
  getFreshItem: (state) => state.freshItem,
};

export const mutations = {
  setSetup(state, data) {
    state.setup = data;
  },
  setCurrency(state, currency) {
    state.setCurrency = currency;
  },
  setItems(state, items) {
    state.items = items;
  },
  setLoading(state, status) {
    state.loading = status;
  },
  setGroupsData(state, groups) {
    state.groupsData = groups;
  },
  // setGroupsIds(state, ids) {
  //   state.groupsIds = ids;
  // },
  setAllModifiers(state, modifiers) {
    state.allModifiers = modifiers;
  },
  toggleGroupActive(state, groupId) {
    const group = state.groupsData.find((group) => group.id === groupId);
    if (group) {
      group.active = !group.active;
    }
  },
  freshItem(state, item) {
    state.freshItem = item;
  },
  setKitchenOpen(state, status) {
    if (state.setup) {
      state.setup.kitchenOpen = status;
    }
  },
};

export const actions = {
  async getSetupData({ commit }) {
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/setup`
      );
      console.log("store-currency", res.currency);
      commit("setCurrency", res.currency);
      commit("setSetup", res);
    } catch (e) {
      console.error(e);
    }
  },

  async getItemsData({ commit }, data) {
    try {
      commit("setLoading", true);
      const recordsPerPage = data.perPageSize;
      const pageNumber = data.pageNumber;
      const response = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/foodandbev/?page=${pageNumber}&records=${recordsPerPage}&searchString=&sort=`
      );
      commit("setItems", response.items);
      return response; // Optionally return the response for handling pagination in the component
    } catch (error) {
      console.error("Error fetching items:", error);
      throw error;
    } finally {
      commit("setLoading", false);
    }
  },
  async getAllGroups({ commit }) {
    try {
      commit("setLoading", true);
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/groups`
      );
      commit("setGroupsData", res);
      commit("setLoading", false);
      return res;
    } catch (error) {
      console.error("Error fetching all groups:", error);
      throw error;
    }
  },
  async toggleGroupActive({ commit }, { groupId, activeState }) {
    try {
      const res = await this.$axios.$patch(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/foodandbev/groups/${groupId}/status`,
        { active: activeState }
      );
      commit("toggleGroupActive", groupId);
      return res;
    } catch (error) {
      console.error("Error updating status:", error);
    }
  },

  async getModifiers({ commit }, data) {
    try {
      commit("setLoading", true);
      const recordsPerPage = data.perPageSize;
      const pageNumber = data.pageNumber;
      const sort = "name+asc";
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/foodandbev/modifiers?page=${pageNumber}&records=${recordsPerPage}&sort=${sort}`
      );
      commit("setAllModifiers", res.data);
      commit("setLoading", false);
      return res;
    } catch (error) {
      console.error("Error fetching modifiers:", error);
      throw error;
    }
  },

  async toggleKitchenHours({ commit }, { kitchenOpen }) {
    try {
      const res = await this.$axios.$patch(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/foodandbev/kitchenHoursToggle`,
        { foodAndBeveragesActive: kitchenOpen }
      );
      commit("setKitchenOpen", kitchenOpen);
      return res;
    } catch (error) {
      console.error("Error toggling kitchen hours:", error);
      throw error;
    }
  },
};
