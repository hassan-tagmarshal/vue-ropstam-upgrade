export const state = () => ({
  host: null,
  token: null,
})

export const mutations = {
  SET_HOST(state, host) {
    state.host = host
  },
  SET_TOKEN(state, token) {
    state.token = token
  },
}

export const actions = {
  setHost({ commit }, host) {
    commit('SET_HOST', host)
  },
  setToken({ commit }, token) {
    commit('SET_TOKEN', token)
  },
  async fetchShareRound({ commit }, shareRoundId) {
    try {
      const response = await this.$axios.get(`/api/share-rounds/${shareRoundId}`)
      commit('setShareRound', response.data)
    } catch (error) {
      console.error('Error fetching share round:', error)
    }
  },
}

export const getters = {
  getHost: (state) => state.host,
  getToken: (state) => state.token,
}
