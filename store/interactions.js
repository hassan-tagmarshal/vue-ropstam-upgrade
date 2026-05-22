import {ref,reactive} from "vue";

export const state = () => ({

    interactionsHistoryList:reactive({
      data:[],
    }),
    templateList:reactive([]),
    interactionsDates:reactive({
        startDate:'',
        endDate:'',
        page: '',
        records: ''
    }),
    exportMarshalNoteHistory:ref([]),
    getValueApi: false
  })
  
  export const getters = {
    //-------------Getter Sidebar value true/false-----------
    getSidebarData(state){
      return state.getValueApi;
    },
    //-------------Getter Interactions HistoryList-----------
    getInteractionsHistoryList(state) {
      return state.interactionsHistoryList;
    },
    //-------------Getter Interactions Dates-----------
    getInteractionsDates(state) {
     return state.interactionsDates;
    },
    //-------------Getter Interactions Dates-----------
    getTemplateList(state) {
    return state.templateList;
    },
    //-------------Getter Marshal Note History-----------
    getMarshalNoteHistory(state) {
      return state.exportMarshalNoteHistory;
    },
     //-------------Selected Start and End Date-----------
    getPageSortData(state){
      return state.interactionsDates;
    }
  }
  
  export const mutations = {
    setApiResponse(state,data){
      state.getValueApi = data;
    },
    //-------------Commit Interactions History List--------------
    async commitInteractionsHistoryList(state,data){
      console.log('getInteractionsHistoryList', data)
      state.interactionsHistoryList=data;
    },
    //-------------Commit Update Interactions History List--------------
    async commitUpdateInteractionsHistoryList(state,data){
      const interactionIndexToBeDelete = state.interactionsHistoryList.findIndex(ele=> ele.id == data)
      typeof interactionIndexToBeDelete !== 'undefined' && (state.interactionsHistoryList.splice(interactionIndexToBeDelete,1))
    },
    //-------------Commit Interactions Dates--------------
    async commitInteractionsDates(state,data){
    state.interactionsDates.startDate=data.startDate;
    state.interactionsDates.endDate=data.endDate;
    state.interactionsDates.page = data.page;
    state.interactionsDates.records = data.records;
    },
    //-------------Commit Template List--------------
    async commitTemplateList(state,data){
      state.templateList=data;
    },
    //-------------Commit Marshal Note History--------------
    async commitMarshalNoteHistory(state,data){
      state.exportMarshalNoteHistory=data;
    },
  }
  
  export const actions = {
    //-------------Save Interactions History List---------------
    async saveInteractionsHistoryList({commit},data){
      data.sort = this.state.sortInteractionData;
      try{
        const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/getAllInteractions`,data)
        await commit('commitInteractionsHistoryList',res);
      }catch(error){}
    },
    //-------------Save Templates---------------
    async saveTemplatesList({commit},data){
      try{
        const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/marshalNotesTemplates`)
        await commit('commitTemplateList',res);
      }catch(error){}
    },
    //-------------Save Interactions Dates---------------
    async saveInteractionsDates({commit},data){
      console.log('saveInteractionsDates >> data', data)
        await commit('commitInteractionsDates',data);
    },
    //-------------Save Marshal Note Template---------------
    async saveMarshalNoteTemplate({commit},data){
      try{
        const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/postMarshalNoteTemplate`,data)
      }catch(error){}
    },
    //-------------Delete Marshal Note Template---------------
    async deleteMarshalNoteTemplate({commit},data){
      try{
        const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/deleteMarshalNoteTemplateById/${data}`)
      }catch(error){}
    },
    //-------------Update Marshal Note Template---------------
    async updateMarshalNoteTemplate({commit},data){
      try{
        const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/updateMarshalNoteTemplateById/${data.id}`,data)
      }catch(error){}
    },
    //-------------Delete Interaction History---------------
    async deleteInteractionsHistory({commit},data){
      try{
        const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/deleteMarshalNoteById/${data}`)
        await commit('commitUpdateInteractionsHistoryList',data);
        return res
      }catch(error){
        return error
      }
    },
    //-------------Export Marshal Note History---------------
    async exportMarshalNoteHistory({commit},data){
      try{
        const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/exportMarshalNoteHistory`,data)
        console.log('getInteractionsHistoryList >> exportMarshalNoteHistory', res)
        await commit('commitMarshalNoteHistory',res);
        return res;
      }catch(error){}
    },
    //-------------Search Templates---------------
    async searchTemplates({commit},data){
      try{
        const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/templates/search`,data)
        if(res){
          await commit('commitTemplateList',res);
        }else{
          await commit('commitTemplateList',null);
        }
      }catch(error){}
    },

       //-------------Search His---------------
    async searchHistory({commit,state},data){
      try{
        const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/interaction/getAllInteractions`, {...state.interactionsDates,
          searchString:data})
        if(res){
          await commit('commitInteractionsHistoryList',res);
        }else{
          await commit('commitInteractionsHistoryList',[]);
        }
      }catch(error){}
    }
  }
