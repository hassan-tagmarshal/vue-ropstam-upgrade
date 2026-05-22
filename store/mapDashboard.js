export const state = () => ({
  mapWidgets: false,
  geoFenceManagement: false ,
  flags: {
    showDrinks: true,
    showFlags: true,
    showMarshal: true,
    showSuperintendant: true,
  },
  showZones: false,
  enableSidebarLocalStorageData: false,
  //Geofence Dashboard
  geofences: null,
  showGeofences: false,
});
export const getters = {
  getSideBarLocalStatus(state) {
    return state.enableSidebarLocalStorageData;
  },
  //-------------Map Widgets Getter-----------
  getMapWidgets(state) {
    return state.mapWidgets;
  },
  //------------GEOFENCE MANAGEMENT GETTER-----------
  getGeoFenceManagement(state) {
    var status = localStorage.getItem('showGeofencesFlags') === 'true';
    return state.geoFenceManagement == null ? status : state.geoFenceManagement;
  },
  //GET FLAGS
  getAllFlags: (state) => state.flags,
  getShowZones: (state) => state.showZones,
  //Geofence Dashboard
  getGeofenceCoordinates: (state) => {
    if(state.geofences){
      return state.geofences?.map((geofence) => {
        if (geofence.geometry && geofence.geometry.coordinates) {
          const coordinates = geofence.geometry.coordinates[0].map((coord) => [
            coord[1],
            coord[0],
          ]);
          const color = geofence.properties?.color || "#000000";

          return { coordinates, color };
        }
        return { coordinates: [], color: "#000000" };
      });
    } else if (localStorage.getItem('processedData')) {
      const processedData =  JSON.parse(localStorage.getItem('processedData'));
      return processedData?.map((geofence) => {
        if (geofence.geometry && geofence.geometry.coordinates) {
          const coordinates = geofence.geometry.coordinates[0].map((coord) => [
            coord[1],
            coord[0],
          ]);
          const color = geofence.properties?.color || "#000000";

          return { coordinates, color };
        }
        return { coordinates: [], color: "#000000" };
      });
    }
    else {
      return [];
    }
  },
  getGeofences: (state) => {
    if (!state.geofences) {
      return [];
    }
    return state.geofences?.filter((geofence) => geofence.properties.isActive).map((geofence) => {
      if (geofence.geometry && geofence.geometry.coordinates) {
        const coordinates = geofence.geometry.coordinates[0].map((coordinate) => [
          coordinate[1],
          coordinate[0],
        ]);
        const color = geofence.properties?.color || "#000000";

        return { coordinates, color };
      }
      return { coordinates: [], color: "#000000" };
    });
  },
  getShowGeofences(state) {
    return state.showGeofences;
  },
};

export const actions = {
  async getFlags({ commit }) {
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/dashboard/settings/map`
      );
      commit("commitFlags", res);
    } catch (e) {
      console.error(e);
    }
  },
  async updateFlags({ state }) {
    try {
      await this.$axios.$patch(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/dashboard/settings/map`,
        state.flags
      );
    } catch (e) {
      console.error(e);
    }
  },
  setShowZones({ commit }, status) {
    commit("setShowZones", status);
  },

  // Geofence Dashboard
  async handleGeofence({ commit }, status) {
    try {
      var geofencesFlag = localStorage.getItem('showGeofencesFlags') === 'true' ? true : false;
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/geofence/geofences/${geofencesFlag}`
      );
      let processedData = geofencesFlag ? res : [];

      localStorage.setItem('processedData',JSON.stringify(processedData));

      commit("commitGeofence", processedData);

    } catch (e) {
      console.error(e);
      localStorage.setItem('processedData',[]);
      commit("commitGeofence", []);
    }
  },
  toggleShowHideGeofences({ commit, dispatch }, status) {
    commit("SET_SHOW_GEOFENCES", status);
    localStorage.setItem('showGeofences', JSON.stringify(status));
    if (status) {
      dispatch("fetchGeofences");
    }
  },
  async fetchGeofences({ commit }) {
    try {
      const res = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/geofence/geofences/true`
      );
      commit("COMMIT_GEOFENCES", res);
    } catch (e) {
      console.error(e);
    }
  },
  initializeGeofences({ commit, dispatch }) {
    const storedShowGeofences = localStorage.getItem('showGeofences');
    const showGeofences = storedShowGeofences ? JSON.parse(storedShowGeofences) : false;
    commit("SET_SHOW_GEOFENCES", showGeofences);
    if (showGeofences) {
      dispatch("fetchGeofences");
    }
  },

  async addtoDashboardCount(_) {

    try {
      const response = await this.$axios.$post(
        `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/coursekpi/addtoDashboardCount`
      );
    } catch (e) {
      console.error("Response addtoDashboardCount error", e);
    }
  }
};

export const mutations = {
  commitAllowLocalSidebarData(state, data) {
    state.enableSidebarLocalStorageData = data;
  },
  //------------Commit Map Widgets--------------
  commitMapWidgets(state, data) {
    state.mapWidgets = data;
  },
  //------------Commit GEOFENCE MANAGEMENT-----------
  commitGeoFenceManagement(state, data) {
    state.geoFenceManagement = data;
  },
  //Commit Sidebar Flags
  commitFlags(state, data) {
    state.flags = data;
  },
  setShowZones(state, status) {
    state.showZones = status;
  },
  //Geofence Dashboard
  commitGeofence(state, data) {
    state.geofences = data;
  },
  SET_SHOW_GEOFENCES(state, status) {
    state.showGeofences = status;
  },
  COMMIT_GEOFENCES(state, data) {
    state.geofences = data;
  }
};
