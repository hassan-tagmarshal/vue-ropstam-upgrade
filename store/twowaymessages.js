export const state = () => ({
    isAllSelected: false,
    selectedTags: [],
  })
  export const getters = {
    //-------------ISALLSELECTED GETTER-----------
    getisAllSelected(state) {
      return state.isAllSelected
    },
    //-------------SELECTED TAGS GETTER-----------
    getSelectedTags(state) {
      return state.selectedTags
    },
  }
  export const mutations = {
    //------------COMMIT ISALL SELECTED--------------
    commitIsAllSelected(state, data) {
      state.isAllSelected = data
    },
    //------------COMMIT SELECTED TAGS--------------
    commitSelectedTags(state, data) {
      state.selectedTags = data
    },
  }
  export const actions = {}
  