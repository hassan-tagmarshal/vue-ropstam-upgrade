// ~/plugins/axios.js
export default function ({ $axios, app, redirect }) {
  $axios.onRequest(config => {
    config.headers['Authorization'] = `Bearer ${app.$auth.$storage.getLocalStorage('token')}`
    config.headers['UserToken'] = `${app.$auth.$storage.getLocalStorage('userToken')}`
    return config
  })

  $axios.onError(async error => {
    const status = error.response?.status
    const valid = error.response?.data?.valid
    
    if (status === 401 && valid === false) {
      await app.$auth.logout()
      app.$auth.$storage.removeUniversal('user');
      app.$auth.$storage.removeUniversal('token');
      app.$auth.$storage.removeUniversal('loggedIn');
      app.$auth.$storage.removeUniversal('baseUrl');
      app.$auth.$storage.removeUniversal('userToken');
      app.$auth.$storage.removeUniversal('legacyToken');
      app.$auth.$storage.removeUniversal('legacyCourse');
      app.$auth.$storage.removeUniversal('userCourses');
      app.$auth.$storage.removeUniversal('isLoggedIn');
      app.$auth.$storage.removeUniversal('associates');
      app.$auth.$storage.removeCookie('XSRF-TOKEN', false);
      app.$router.push({
        name: 'login',
      })
      app.$store.commit('interactions/setApiResponse',false);
      localStorage.clear();
      localStorage.removeItem('processedData');
    }

    return Promise.reject(error)
  })
}
