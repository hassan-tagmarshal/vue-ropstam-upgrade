import { ref } from "vue";
export const state = () => ({
    activeRoundsData:'',
    showPendingLoader : false,
    toolTipDeviceId:'',
    toolTipDeviceInfo:ref([])
  })
  export const getters = {
     //-------------Getter TagSideBar Header-----------
     getLoaderStatus(state){
      return state.showPendingLoader;
     },
    //-------------Getter TagSideBar Header-----------
     getToolTipDeviceInfo(state){
        return state.toolTipDeviceInfo;
    },
    //-------------Getter TagSideBar Header-----------
    getToolTipDeviceId(state){
      return state.toolTipDeviceId;
   },
    //------------Getter Active Rounds Data-----------
    getActiveRoundsData(state){
      return state.activeRoundsData;
  },
  }
  export const mutations = {
    // Commit ShowLoader Pending State
    commitShowLoader(state,data){
      state.showPendingLoader = data;
    },
    //-------------Commit ToolTipDeviceInfo--------------
    commitToolTipDeviceInfo(state,data){
        state.toolTipDeviceInfo=data;
    },
    //-------------Commit ToolTipDeviceId--------------
    commitToolTipDeviceId(state,data){
      state.toolTipDeviceId=data;
    },
    //------------Commit ActiveRounds Data-------------
    commitActiveRoundsData(state,data){
      state.activeRoundsData=data;
  },
  }
  export const actions = {
    //-------------Set ToolTipDeviceInfo---------------
    async setToolTipDeviceInfo({commit},data){
        // try{
            const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/roundInfoByRoundId/${data}`)
           
            if(res){
              await commit('commitToolTipDeviceInfo',res);
              await commit('commitShowLoader',true);
            }else{
              await commit('commitToolTipDeviceInfo',null);
              await commit('commitShowLoader',false);
            }
        // }catch(error){}
    },
    //-------------Set ToolTipDeviceId---------------
    async setToolTipDeviceId({commit},data){
      await commit('commitToolTipDeviceId',data);
    },
  }

