export const state = {
    currentUrl: null,
    height: window.innerHeight||document.documentElement.clientHeight||document.body.clientHeight,
}

export const mutations = {
    resize(state, height) {
        state.height = height
    },

    setCurrentUrl(state, uri) {
        state.currentUrl =
            `https://${this.$auth.$storage.getLocalStorage('legacyCourse')}.tagmarshal.com${uri}` +
            `?token=${this.$auth.$storage.getLocalStorage('legacyToken')}`
    }
}