
export const state = () => ({
    user:localStorage.getItem('undefineduser'),
    loggedIn:localStorage.getItem('undefinedloggedIn'),
    token: localStorage.getItem('undefinedtoken'),
    baseUrl:localStorage.getItem('undefinedbaseUrl'),
    userToken:localStorage.getItem('undefinedUserToken'),
    
  })
  export const getters = {
  }
  export const mutations = {
    commitUserToken(state,data){
      state.userToken=data;
    },
  }
  export const actions = {
    async setUserToken({commit},data){
      await commit('commitUserToken',data);
    },
  }

