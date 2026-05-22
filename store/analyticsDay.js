export const state = () => ({
    payload: null,  
    groupsTrackedData: null,
    averageRoundTimeData: null,
    conditionsData: null,
    playingGroupPerformanceData: null,
    onCourseInteractionsData: null,
    holeStatsData: null,
    paceDistributionData: null,
    groupPerformanceEventsById: [],
    groupPerformanceEventsByDate: [],
    groupPerformanceTooltipByRoundDate: [],
    groupPerformanceDayTooltip: [],
    trackmapPagePayloadId: null,
    detailPagePayloadDate: null,
    analyticsPayload: null,
    requestedIndices: [],payload: null,
    requestedDates: [],
  })
  export const getters = {

    getPayload: state => state.payload,
    getDayGroupsTrackedData(state) {
        return state.groupsTrackedData
    },
    getDayAverageRoundTimeData(state) {
        return state.averageRoundTimeData
    },
    getDayConditionsData(state) {
        return state.conditionsData
    },
    getDayPlayingGroupPerformanceData(state) {
        return state.playingGroupPerformanceData
    },
    getDayOnCourseInteractionsData(state) {
        return state.onCourseInteractionsData
    },
    getDayHoleStatsData(state) {
        return state.holeStatsData
    },
    getDayPaceDistributionData(state) {
        return state.paceDistributionData
    },
    getDayGroupPerformanceEventsById(state) {
        return state.groupPerformanceEventsById
    },
    getDayGroupPerformanceEventsByDate(state) {
        return state.groupPerformanceEventsByDate
    },
    getDayGroupPerformanceTooltipByRoundDate(state) {
        return state.groupPerformanceTooltipByRoundDate
    },
    getDayGroupPerformanceDayTooltip(state) {
        return state.groupPerformanceDayTooltip
    },
    getDayTrackmapPagePayload(state) {
      return state.trackmapPagePayloadId
    },
    getDayDetailPagePayload(state) {
      return state.detailPagePayloadDate
    },
    getDayAnalyticsPayload(state) {
      return state.analyticsPayload
    },
    getDayRequestedIndices(state) {
      return state.requestedIndices
    },
    getDayRequestedDates(state) {
      return state.requestedDates
    },

  }
  export const mutations = {

    setPayload(state, payload) {
      state.payload = payload
    },
    setGroupsTrackedData(state, data) {
    state.groupsTrackedData = data;
    },
    setAverageRoundTimeData(state, data) {
    state.averageRoundTimeData = data;
    },
    setConditionsData(state, data) {
    state.conditionsData = data;
    },
    setPlayingGroupPerformanceData(state, data) {
    state.playingGroupPerformanceData = data;
    },
    setOnCourseInteractionsData(state, data) {
    state.onCourseInteractionsData = data;
    },
    setHoleStatsData(state, data) {
    state.holeStatsData = data;
    },
    setPaceDistributionData(state, data) {
    state.paceDistributionData = data;
    },
    setPlayingGroupPerformanceDayEventsData(state, { payload, response }) {
      response.id = payload
      state.groupPerformanceEventsById.push(response)
    },
    setPlayingGroupPerformanceEventsDateData(state, { payload, response }) {
        response.date = payload
        state.groupPerformanceEventsByDate.push(response)
    },
    setPlayingGroupPerformanceTooltipByRoundDate(state, { payload, response }) {
        response.day = payload
        state.groupPerformanceTooltipByRoundDate.push(response)
    },
    setRequestedDates(state,  { payload }) {
      state.requestedDates.push(payload)
    },
    setPlayingGroupPerformanceDayTooltip(state, { payload, response }) {
        response.rounId = payload
        state.groupPerformanceDayTooltip.push(response)
    },
    setRequestedIndices(state,  { idIndex }) {
      state.requestedIndices.push(idIndex)
    },
    setTrackmapPagePayload(state, payload) {
      state.trackmapPagePayloadId = payload;
    },
    setDetailPagePayload(state, payload) {
      state.detailPagePayloadDate = payload;
    },
    setAnalyticsPayload(state, payload) {
      state.analyticsPayload = payload;
    },
    resetAnalyticsState(state) {
      state.groupsTrackedData = null;
      state.averageRoundTimeData = null;
      state.conditionsData = null;
      state.playingGroupPerformanceData = null;
      state.onCourseInteractionsData = null;
      state.holeStatsData = null;
      state.paceDistributionData = null;
  },
  }
  export const actions = {
    //------------------------GET ALL ANALYTICS------------------------
    async getDayAnalytics({ commit, dispatch }, payload) {
      commit('resetAnalyticsState')
      commit('setPayload', payload)
        try {
            console.log('fetchGroupsTracked',payload )

            await Promise.all([
                dispatch('fetchGroupsTracked', payload),
                dispatch('fetchAverageRoundTime', payload),
                dispatch('fetchConditions', payload),
                dispatch('fetchPlayingGroupPerformance', payload),
                dispatch('fetchOnCourseInteractions', payload),
                dispatch('fetchHoleStats', payload),
                dispatch('fetchPaceDistribution', payload)
            ])
        } catch (error) {
          console.error('Error fetching analytics data:', error);
        }
      },
      //------------------------FETCH GROUPS TRACKED------------------------
      async fetchGroupsTracked({ commit }, payload) {
        console.log('fetchGroupsTracked',payload )
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/groupstracked`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setGroupsTrackedData', response);
        } catch (error) {
          if (error.response && error.response.status >= 400) {
            commit('setGroupsTrackedData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH AVG. ROUND-TIME------------------------
      async fetchAverageRoundTime({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/avgroundtime`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setAverageRoundTimeData', response);
        } catch (error) {
          if (error.response && error.response.status >= 400) {
            commit('setAverageRoundTimeData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH WEATHER CONDITIONS------------------------
      async fetchConditions({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/conditions`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setConditionsData', response);
        } catch (error) {
          if (error.response && error.response.status >= 400) {
            commit('setConditionsData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH PLAYING GROUP PERFORMANCE------------------------
      async fetchPlayingGroupPerformance({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/playingGroupPerformance`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setPlayingGroupPerformanceData', response);
        } catch (error) {
          if (error.response && error.response.status >= 400) {
            commit('setPlayingGroupPerformanceData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH ON COURSE INTERACTIONS------------------------
      async fetchOnCourseInteractions({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/onCourseInteractions`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setOnCourseInteractionsData', response);
        } catch (error) {
          if (error.response && error.response.status >= 400) {
            commit('setOnCourseInteractionsData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH HOLE STATS------------------------
      async fetchHoleStats({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/holeStats`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setHoleStatsData', response);
        } catch (error)  {
          if (error.response && error.response.status >= 400) {
            commit('setHoleStatsData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH PACE DISTRIBUTION------------------------
      async fetchPaceDistribution({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/paceDistribution`;
        try {
          const response = await this.$axios.$get(url, { params: payload });
          commit('setPaceDistributionData', response);
        } catch (error) {
          if (error.response && error.response.status >= 400) {
            commit('setPaceDistributionData', '');
          } else {
            throw error
          }
        }
      },
      //------------------------FETCH PLAYING GROUP EVENTS BY ID-----------------------
      async fetchPlayingGroupPerformanceDayEvents({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/analyticshub/playingGroupPerformanceDayEvents`
        commit("setRequestedDates", { payload })
        let params = this.getters['analyticsDay/getPayload']
        delete params.to
        delete params.from
        try {
          const response = await this.$axios.$get(`${url}/${payload}`,{params})
          commit("setPlayingGroupPerformanceDayEventsData", { payload, response })
        } catch (error) {
          throw error
        }
      },
      //------------------------FETCH PLAYING GROUP EVENTS BY DATE-----------------------
      async fetchPlayingGroupPerformanceEventsByRoundDate({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/analyticshub/playingGroupPerformanceEventsByRoundDate`
        commit("setRequestedDates", { payload })
        let params = this.getters['analyticsDay/getPayload']
        delete params.to
        delete params.from
        try {
          const response = await this.$axios.$get(`${url}/${payload}`,{params})
          commit("setPlayingGroupPerformanceEventsDateData", { payload, response })
        } catch (error) {
          throw error
        }
      },
      //------------------------FETCH PLAYING GROUP TOOLTIP BY DATE-----------------------
      async fetchPlayingGroupPerformanceTooltipByRoundDate({ commit }, payload) {
        const url = `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/analyticshub/playingGroupPerformanceTooltipByRoundDate`
        commit("setRequestedDates", { payload })
        let params = this.getters['analyticsDay/getPayload']
        delete params.to
        delete params.from
        try {
          const response = await this.$axios.$get(`${url}/${payload}`,{params})
          commit("setPlayingGroupPerformanceTooltipByRoundDate", { payload, response })
        } catch (error) {
          throw error
        }
      },
      //------------------------FETCH PLAYING GROUP TOOLTIP BY ID-----------------------
      async fetchPlayingGroupPerformanceDayTooltip({ commit }, { payload, idIndex }) {
        let params = this.getters['analyticsDay/getPayload']
      delete params.to
      delete params.from
        const url = `${this.$auth.$storage.getLocalStorage(
          "baseUrl"
        )}/analyticshub/playingGroupPerformanceDayTooltip`
        commit('setRequestedIndices', { idIndex })
        try {
          const response = await this.$axios.$get(`${url}/${payload}`,{params})
          response.idIndex = idIndex
          commit('setPlayingGroupPerformanceDayTooltip', { payload, response })
        } catch (error) {
          throw error
        }
      },
      trackmapPagePayload({ commit }, payload) {
        commit('setTrackmapPagePayload', payload)
      },
      detailPagePayload({ commit }, date) {
        commit('setDetailPagePayload', date)
      },
      async fetchDetailDataWithDate({ commit }, payload) {
        const url = `/analyticshub/playingGroupPerformance`;
        try {
          const response = await this.$axios.$get(url, { params: payload })
          commit('setPlayingGroupPerformanceData', response)
        } catch (error) {
          throw error
        }
      },
      saveAnalyticsPayload({ commit }, payload) {
        // const { from, to, ...rest } = payload   // Exclude 'from' and 'to' properties from the payload
        commit('setAnalyticsPayload', payload)
      }
  }
  