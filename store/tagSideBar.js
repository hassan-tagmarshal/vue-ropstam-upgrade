import { ref, reactive } from 'vue'

export const state = () => ({
  mainSidebar: null,
  closeWidget: null,
  roundId: '',
  startRoundId: null,
  endRoundId: null,
  endRoundData: null,
  isInactiveRound: null,
  PlayerAndTeetimeCard: '',
  tagSideBarHeader: ref([]),
  roundInformation: ref([]),
  marshalNotesByRoundId: ref([]),
  marshalNoteTemplates: ref([]),
  holeTimesByRoundId: ref([]),
  teetimesByCurrentDate: ref([]),
  teetimesStatus: null,

  teeTimeByDate: ref([]),
  roundControlTime: ref(''),
  playerTeetimeList: ref([]),
  teetimesByRoundId: ref([]),
  toggleDragableCards: reactive([]),
  widgetCheck: '',
  roundControlCheck: null,
  playerData: ref([]),
  widgetOrder: ref([]),
  activeInactiveRounds: 'set-active',
  clickEditBtnPlayerWidget : false,
})
export const getters = {
  getEditBtnStatus(state){
    return state.clickEditBtnPlayerWidget
  },
  getMainTagSidebar(state) {
    return state.mainSidebar
  },
  //-------------Getter WidgetCheck-----------------
  getWidgetCheck(state) {
    return state.widgetCheck
  },
  //-------------Getter TagSideBar Header-----------
  getRoundInformation(state) {
    return state.roundInformation
  },
  //-------------Getter Round ID----------
  getRoundId(state) {
    return state.roundId
  },
  //-------------Getter Teetimes By Current Date----------
  getTeetimesByCurrentDate(state) {
    return state.teetimesByCurrentDate
  },


  getTeetimesByCurrentDateStatus(state) {
    return state.teetimesStatus
  },
  //-------------Getter Teetimes By  Date----------
  getTeeTimeByDate(state) {
    return state.teeTimeByDate
  },
  //-------------Getter Round Control Time---------
  getRoundControlTime(state) {
    return state.roundControlTime
  },
  //-------------Getter Player TeeTime---------
  getPlayerTeeTime(state) {
    return state.playerTeetimeList
  },
  //-------------Getter Teetimes By RoundId----------
  getTeetimesByRoundID(state) {
    return state.teetimesByRoundId
  },
  //-------------Get Toggle DragableCards-------------
  getToggleDragableCards(state) {
    return state.toggleDragableCards
  },
  //-------------Get Toggle DragableCards-------------
  getPlayerAndTeetimeCard(state) {
    return state.PlayerAndTeetimeCard
  },
  //---------------Get Round Control -----------------
  getRoundControlCheck(state) {
    return state.roundControlCheck
  },
  //-----------------Get Player Data -----------------
  getPlayerData(state) {
    return state.playerData
  },
  //---------------ActiveInactive Rounds Toggle --------------
  getActiveInactiveRounds(state) {
    return state.activeInactiveRounds
  },
  //----------------- Get Widget Order -----------------
  getWidgetOrder(state) {
    return state.widgetOrder
  },
  //----------------- Get IsInactiveRound Order -----------------
  getIsInactiveRound(state) {
    return state.isInactiveRound
  },
  //------------- Get Close Widget -------------
  getCloseWidget(state) {
    return state.closeWidget
  },
  //------------- Get Start RoundID -------------
  getStartRoundId(state) {
    return state.startRoundId
  },
  //------------- Get END RoundID -------------
  getEndRoundId(state) {
    return state.endRoundId
  },
  //------------- Get END Round DATA -----------
  getEndRoundData(state) {
    return state.endRoundData
  },
}
export const mutations = {
  setStatusEditBtn(state,data){
    state.clickEditBtnPlayerWidget = data;
  },
  setMainTagSidebar(state, data) {
    state.mainSidebar = data
  },
  //------------- Set Close Widget --------------
  setCloseWidget(state, data) {
    state.closeWidget = data
  },
  //--------------Commit Round Id----------------
  setRoundId(state, data) {
    state.roundId = data
  },
  //---------Commit Widget Check-----------------
  setWidgetCheck(state, data) {
    state.widgetCheck = data
  },
  //---------Commit Round Information------------
  setRoundInformation(state, data) {
    state.roundInformation = data
  },
  //-------------Set Teetimes BY current Date------------------
  setTeetimesByCurrentDate(state, payload) {
    state.teetimesByCurrentDate = payload.data;
    state.teetimesStatus = payload.status; // Assuming you've defined `teetimesStatus` in the state
  },
  //----------------Set Teetimes BY Date-----------------------
  setTeetimesByDate(state, data) {
    state.teeTimeByDate = data
  },
  //------------------Round Control Setter---------------------
  setRoundControlTime(state, payload) {
    state.roundControlTime = payload
  },
  //------------------setting player tee time------------------
  setPlayerTeeTime(state, payload) {
    state.playerTeetimeList = payload
  },
  //------------------setting teetimes By Round ID-------------
  setTeetimesByRoundId(state, data) {
    state.teetimesByRoundId = data
  },
  //------------------setting teetimes By Round ID-------------
  setPlayerAndTeetimeCard(state, data) {
    state.PlayerAndTeetimeCard = data
  },
  //----------------SET TOOGLE DRAGABLE------------------------
  setToggleDragableCards(state, data) {
    state.toggleDragableCards.value = data
  },
  //---------------- SET ROUND CONTROL ------------------------
  setRoundControlCheck(state, data) {
    state.roundControlCheck = data
  },
  //---------------- SET PLAYER DATA --------------------------
  setPlayerData(state, data) {
    state.playerData = data
  },
  //---------------- SET ACTIVE INACTIVE ROUNDS ---------------
  setActiveInactiveRounds(state, data) {
    state.activeInactiveRounds = data
  },
  //---------------- SET WIDGET ORDER ---------------
  setWidgetOrder(state, data) {
    state.widgetOrder = data
  },
  //---------------- SET ISINACTIVEROUND ---------------
  setIsInactiveRound(state, data) {
    state.isInactiveROund = data
  },
  //---------------- SET START ROUNDID --------------
  setStartRoundId(state, data) {
    state.startRoundId = data
  },
  //---------------- SET END ROUNDID ---------------
  setEndRoundId(state, data) {
    state.endRoundId = data
  },
  //---------------- SET END ROUND DATA ------------
  setEndRoundData(state, data) {
    state.endRoundData = data
  },
}
export const actions = {
  //--------------Round Information----------------------
  setRoundInformation({ commit }, data) {
    commit('setRoundInformation', data)
  },
  async detachRounds({ commit }, roundId) {
    try {
      const response = await this.$axios.patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/trackmap/detachRound/${roundId}`)
      return response
    } catch (err) {
      return err
    }
  },
  // //--------------Get Teetimes By Current Date----------------------
  async teetimesByCurrentDate({ commit, state }) {
    let date = new Date();
    let form = {
      date: '',
    };
    let result = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    form.date = result;
  
    try {
      const response = await this.$axios.post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimeByDate`, form);
      const { data, status } = response;
  
      // Commit both the response data and the status code
      commit('setTeetimesByCurrentDate', { data, status });
      return { data, status };
    } catch (error) {
      // Handle the error if needed
      console.error('API request failed:', error);
      return { status: error.response?.status || 500, data: null };
    }
  },
  //--------------TOOGLE DRAGABLE CARDS----------------------
  async toggleDragableCards({ commit }, data) {
    try {
      const res = data
      await commit('setToggleDragableCards', res)
    } catch (error) {}
  },
  //--------------IsInActive----------------------
  async isInactiveROundAction({ commit }, data) {
    try {
      const res = data
      await commit('setIsInactiveRound', res)
    } catch (error) {}
  },
  //--------------------PlayerAndTeetimeCard----------------
  async setPlayerAndTeetimeCard({ commit }, data) {
    try {
      await commit('setPlayerAndTeetimeCard', data)
    } catch (error) {}
  },
  //--------------------SET WIDGET ORDERS----------------
  async setWidgetOrders({ commit }, data) {
    try {
      const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/getWidgetOrder`)
      await commit('setWidgetOrder', res)
    } catch (error) {}
  },
  //--------------INDEX------------------------------
  async index({ commit }, payload) {
    try {
      const response = await this.$axios.get(`${this.$auth.$storage.getLocalStorage('baseUrl')}${payload.url}`);
      
      // Log the response for debugging
      console.log("API Response Active Tags:", response);
  
      if (payload.type === 'setPlayerTeeTime') {
        await commit('setPlayerTeeTime', response.data);
      }
      
      return response;
    } catch (err) {
      console.error("API Error:", err); // Log the error for debugging
      return 500;
    }
  },
  //-----------------SHOW------------------------
  async show({ commit }, payload) {
    try {
      const response = await this.$axios.get(`${this.$auth.$storage.getLocalStorage('baseUrl')}${payload.url}/${payload.id}`)
      if (payload.type === 'setRoundTime') {
        await commit('setRoundControlTime', response.data.startTime)
      }
      if (payload.type === 'roundInfo') {
        await commit('setRoundInformation', response)
      }
      return response
    } catch (err) {
      return err
    }
  },
  //-------------------STORE----------------------
  async store({ commit }, payload) {
    try {
      const response = await this.$axios.post(`${this.$auth.$storage.getLocalStorage('baseUrl')}${payload.url}`, payload.data)
      // Setting time round control tab
      if (payload.type === 'setRoundTime') {
        await commit('setRoundControlTime', payload.data.time)
      }
      return response
    } catch (err) {
      return err
    }
  },
}
