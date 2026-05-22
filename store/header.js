import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    mobileNav: false, // Initialize with a default value
  },
  mutations: {
    setMobileNav(state, value) {
      state.mobileNav = value;
    },
  },
});