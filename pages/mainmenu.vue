<template>
    <div class="main-menu" ref="mainmenu">
      <el-container class="container-main-menu">
        <el-header>
          <HeaderTee @sideBarToggle="hideWidgets()" />
        </el-header>
        <div class="vertical-navbar">
          <Transition duration="100" name="bounce">
            <SideBar class="main-display-item" :isShow="isShow" @sidebarCollapsed="sidebarCollapsed" />
          </Transition>
          <!-- <MobileMenu /> -->
        </div>
        <el-main class="main-menu-head d-flex">
          <div id="mainDiv" class="d-flex" style="position: absolute; width: 100%">
            <div style="display: none" id="hiddenContainer"></div>

            <div v-show="getMapWidgets" id="draggablesDiv" class="section-2">
              <div class="drop-goals">
                <div>
                  <div id="goalId">
                    <!-- <Goals @dataUpdated="handleGoalDataUpdated"/> -->
                    <Goals />
                  </div>

                  <div id="dailyInfoId">
                    <!-- <DailyInfo @dataUpdated="handleDailyDataUpdated"/> -->
                    <DailyInfo />
                  </div>
                </div>

                <div>
                  <div id="timeId">
                    <!-- <TimeSchedule  @dataUpdated="handleTimingDataUpdated"/> -->
                    <TimeSchedule />
                  </div>
                </div>
              </div>
              <div class="d-flex justify-content-end align-items-center">
                <span class="me-4 drag-module-exit" @click="cancelChanges">Exit</span>
                <el-button @click="saveChanges" class="drag-module-save"> <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" /> Save Changes </el-button>
              </div>
            </div>
          </div>

          <div class="flexbox">
            <Transition duration="100" name="bounce">
              <!-- <WidgetsModal/> -->
            </Transition>
            <div class="main-menu-content">
              <!-- <img src="../assests/icons/map-min.png" alt="" class="img-map" width="400" height="400"> -->
              <Map @mapClicked="mapClicked" @getRoundDetails="getRoundDetails" @activeRounds="passActiveRounds" />
              <GapMonitor
                :showGapCards="showGapCards"
                @passSideBarData="openSideBar"
                :style="{ width: gapMonitorWidth }"
              />
            </div>
            <div id="content" class="sidebar-drag-main-menu">
              <Transition name="slide-fade">
                <SideBarDrag @roundStarted="roundStartEvent()" @close="isSideBar = false" v-if="isSideBar && getOpenDeviceTracker == false" :player-data="playerData" />
                <DeviceTrackerSidebar v-if="getOpenDeviceTracker" :groupedTrackerDevices="groupedTrackerDevices" @setPlayerDevices="setPlayerDevices" @device-tracker-closed="handleDeviceTrackerClosed" />
              </Transition>
            </div>
          </div>
        </el-main>
      </el-container>
    </div>
  </template>

  <script>
  import WidgetsModal from '../components/map-dashboard/WidgetsModalold.vue'
  import HeaderTee from '../components/header/HeaderTee.vue'
  import SideBar from '../components/main-menu/SideBar.vue'
  import MobileMenu from '../components/main-menu/mobile-menu.vue'
  import GapMonitor from '../components/map-dashboard/GapMonitor.vue'
  import Map from '../components/map-dashboard/Map.vue'
  import Goals from '../components/map-dashboard/Goals.vue'
  import DailyInfo from '../components/map-dashboard/DailyInfo.vue'
  import TimeSchedule from '../components/map-dashboard/TimeSchedule.vue'
  import '../assests/css/main-menu.css'
  import SideBarDraggable from '~/components/sidebar-module/SidebarDrag/SideBarDraggable.vue'
  import SideBarDrag from '~/components/sidebar-module/SidebarDrag/SideBarDrag.vue'
  import { reactive, ref } from 'vue'
  import { mapMutations, mapActions, mapGetters } from 'vuex'
  import Table from '../components/map-dashboard/Table.vue'
  import DeviceTrackerSidebar from '~/components/DeviceTracker/DeviceTrackerSidebar'

  export default {
    components: {
      HeaderTee,
      GapMonitor,
      SideBar,
      SideBarDraggable,
      SideBarDrag,
      Map,
      Goals,
      DailyInfo,
      TimeSchedule,
      MobileMenu,
      WidgetsModal,
      Table,
      DeviceTrackerSidebar,
    },
    data() {
      return {
        visibleCardIds: [],
        isCartHistory: false,
        isDeviceTracker: false,
        playerDevices: '',
        groupedTrackerDevices: null,
        isMobileNav: '',
        activeRoundsData: ref([]),
        moveableCounter: 0,
        props: ['id'],
        status: '',
        isLoading: false,
        isShow: false,
        showGapCards: false,
        isSideBar: false,
        playerData: null,
        showDraggablesDiv: true,
        hideDraggablesDiv: false,
        dailyInfoData: '',
        clonedCard: null,
        initialCardPositions: {},
        cardPositions: [],
        cardPositionsAfterDrag: [],
        cardFlags: {
          goalId: false,
          dailyInfoId: false,
          timeId: false,
        },
        gapMonitorWidth: 'calc(100% - 64px) !important',
        positionChanged: false,
        toggleCard: reactive({
          BarChart: true,
          RoundInformationWidget: true,
          PlayerTeetimeSelect: true,
          PlayerTimesWidget: true,
          PlayerAssistanceWidget: true,
          PremiumRoundWidget: true,
          PremiumHoleTimes: true,
          RoundControlWidget: true,
          DeviceInformation: true,
          ControlRoundWidget: true,
          PlayerTimesManualWidget: true,
        }),
      }
    },

    mounted() {
      this.$store.dispatch('tagSideBar/toggleDragableCards', this.toggleCard)
      this.$store.dispatch('tagSideBar/setMarshalNoteTemplates')
      this.$store.dispatch('mapDashboard/initializeGeofences');
      this.getGroupedTrackerDevices()
      // await this.loadWidgetPositions()
      this.showClonedCards()
      this.createCardOnReload()
      this.hiddenOriginalCardFromLocalStorage()

      setTimeout(() => {
        this.showAndHideCloneCards()
      }, 0)

      // this.handleCardClick()
    },
    watch: {
      getMapWidgets: {
        handler(newValue, oldValue) {
          localStorage.setItem('getMapWidgets', JSON.stringify(this.getMapWidgets))
          if (newValue) {
            const cardIdsToSkip = this.getCardIdsToSkip()
            const cardIds = ['dailyInfoId', 'timeId', 'goalId']
            cardIds.forEach((cardId) => {
              if (!cardIdsToSkip.includes(cardId)) {
                this.handleCardClick(cardId)
              }
            })
          } else if (oldValue) {
            // this.destroyCard("timeId");
            // this.destroyCard("dailyInfoId");
            // this.destroyCard("goalId");
          }
        },
      },
      isSideBar: {
        handler(newVal) {
          if (newVal) {
            this.showGapCards = false
          }
        },
      },

      getOpenDeviceTracker: {
        handler(newVal) {
          if (newVal) {
            this.showGapCards = false
          }
        },
      },
    },
    computed: {
      ...mapGetters('mapDashboard', ['getMapWidgets']),
      ...mapGetters('deviceTracker', ['getOpenDeviceTracker']),
      ...mapGetters('tagSideBar', ['getRoundId', 'getCloseWidget']),
    },
    beforeRouteLeave(to, from, next) {
      this.$store.dispatch('deviceTracker/setOpenDeviceTracker', false)
      this.$store.commit('deviceTracker/commitFixInformation', null)
      next()
    },
    beforeDestroy() {
      this.removeClonedCards()
      this.commitMapWidgets(false)
      localStorage.setItem('getMapWidgets', JSON.stringify(false))
      this.$store.dispatch('deviceTracker/setOpenDeviceTracker', false)
      this.$store.commit('deviceTracker/commitFixInformation', null)
    },
    methods: {
      ...mapMutations('tagSideBar', ['setPlayerData', 'setRoundId', 'setPlayerAndTeetimeCard', 'setCloseWidget']),
      ...mapActions('tagSideBar', ['teetimesByRoundID']),
      ...mapGetters('tagSideBar', ['getTeetimesByRoundID', 'getPlayerData', 'getCloseWidget']),
      ...mapMutations('mapDashboard', ['commitMapWidgets']),

      handleDeviceTrackerClosed() {
        this.isSideBar = true;

        if (this.playerData) {
          setTimeout(() => {
            const currentData = {...this.playerData};
            this.playerData = null;
            this.$nextTick(() => {
              this.playerData = currentData;
              this.setPlayerData(currentData);
            });
          }, 100);
        }
      },

      sidebarCollapsed(newVal) {

        this.gapMonitorWidth = newVal ? 'calc(100% - 64px) !important' : 'calc(100% - 325px) !important';
      },

      //--------------GET GROUPED DEVICES----------------
      async getGroupedTrackerDevices() {
        try {
          this.groupedTrackerDevices = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/device/tracker`)
        } catch (error) {}
      },
      setPlayerDevices(data) {
        this.playerDevices = data
      },
      hideSideBar(val){
        if(this.isSideBar == true){
          this.isShow = false;
        }else{
           this.isShow = val;
        }
      },
      openSideBar(data){
        this.isSideBar = true;
       setTimeout(()=>{
         this.playerData = data;
       },1000)
      },

      createCardOnReload() {
        const cardIds = ['dailyInfoId', 'timeId', 'goalId']
        const storedPositions = JSON.parse(localStorage.getItem('cardPositions'))
        cardIds.forEach((cardId) => {
          if (storedPositions && storedPositions.length) {
            const findedObject = storedPositions.find((cur) => cur.id == cardId)
            if (findedObject) {
              this.handleCardClick(cardId, findedObject)
            }
          }
        })
      },
      roundStartEvent() {},
      getCardIdsToSkip() {
        const storedPositions = localStorage.getItem('cardPositions')
        const cardPositions = storedPositions ? JSON.parse(storedPositions) : {}
        return Object.keys(cardPositions)
      },
      //-----------------------REMOVE CLONE BEFORE DESTROY-----------------------
      removeClonedCards() {
        const clonedCards = document.querySelectorAll('.ui-draggable')
        // clonedCards.forEach((clonedCard) => clonedCard.remove())
        clonedCards.forEach((clonedCard) => {
          clonedCard.classList.add('hidden')
        })
      },
      //-----------------------SHOW CLONE BEFORE REDIRECT-----------------------
      showClonedCards() {
        const clonedCards = document.querySelectorAll('.ui-draggable')
        clonedCards.forEach((clonedCard) => {
          const cardId = clonedCard.id.replace('-cloned', '')
          clonedCard.classList.remove('hidden')
          this.visibleCardIds.push(cardId)
        })
      },
      //-----------------------CARD CLONING & DRAG-----------------------
      handleCardClick(cardId, reloadedPosition) {
        setTimeout(() => {
          const originalCard = $('#' + cardId)
          const clonedCardId = cardId + '-cloned'
          const existingClonedCard = $('#' + clonedCardId)
          this.cardPositionsAfterDrag = JSON.parse(localStorage.getItem('cardPositions')) ? JSON.parse(localStorage.getItem('cardPositions')) : this.cardPositionsAfterDrag
          const isDragged = this.cardPositionsAfterDrag.some((position) => position.id === cardId)

          if (existingClonedCard.length > 0) {
            const presentClonedCard = $(existingClonedCard[0])
            const initialPosition = this.getCardIntialPosition()[cardId]
            if (isDragged && !presentClonedCard.hasClass('hidden')) {
              return
            }
            presentClonedCard.css({
              top: initialPosition.top + 'px',
              left: initialPosition.left + 'px',
              zIndex: '1',
              visibility: 'visible',
            })

            presentClonedCard.removeClass('hidden')
            const iconElement = $(existingClonedCard[0]).find('.gap-arrow-widgets-goal')
            const closeIconSrc = require('@/assests/icons/close.svg')
            const arrowIconSrc = require('@/assests/icons/arrow-map-dashboard.svg')

            if (presentClonedCard.position().left === initialPosition.left && presentClonedCard.position().top === initialPosition.top) {
              iconElement.attr('src', arrowIconSrc)
            } else {
              iconElement.attr('src', closeIconSrc)
            }
            return
          }

          const clonedCard = originalCard.clone()
          clonedCard.children().children().attr('id', '')
          clonedCard.attr('id', clonedCardId)
          const iconElement = clonedCard.find('.gap-arrow-widgets-goal')
          const originalIconSrc = iconElement.attr('src')
          const closeIconSrc = require('@/assests/icons/close.svg')
          if (reloadedPosition) {
            clonedCard.css({
              position: 'absolute',
              top: reloadedPosition.y + 'px',
              left: reloadedPosition.x + 'px',
              zIndex: '1',
            })
            iconElement.attr('src', closeIconSrc)
          } else {
            clonedCard.css({
              position: 'absolute',
              top: originalCard.offset().top + 'px',
              left: originalCard.offset().left + 'px',
              zIndex: '1',
            })
          }

          iconElement.on('click', () => {
            if (!JSON.parse(localStorage.getItem('getMapWidgets'))) {
              this.destroySingle(cardId)
            }
            this.resetCardPosition(cardId)
          })

          clonedCard.draggable({
            drag: (event, ui) => {
              const currentPosition = ui.position
              const newPosition = {
                id: cardId,
                x: currentPosition.left,
                y: currentPosition.top,
              }
              const existingPosition = this.cardPositionsAfterDrag.find((position) => position.id === cardId)
              // console.log('after-drag-positions', existingPosition)
              if (existingPosition) {
                existingPosition.x = newPosition.x
                existingPosition.y = newPosition.y
              } else {
                this.cardPositionsAfterDrag.push(newPosition)
                this.saveCardAfterPosition(this.cardPositionsAfterDrag)
              }
              iconElement.attr('src', closeIconSrc)
            },
            stop: async (event, ui) => {
              const currentPosition = ui.position
              const newPosition = {
                id: cardId,
                x: currentPosition.left,
                y: currentPosition.top,
              }
              this.saveCardPositionsToStorage(newPosition, cardId)
              const existingPosition = this.cardPositionsAfterDrag.find((position) => position.id === cardId)
              // console.log("positions", existingPosition, clonedCardId);
              // if (existingPosition) {

              //   const apiPayload = {};
              //   switch (cardId) {
              //     case "goalId":
              //       apiPayload.goals = {
              //         x: existingPosition.x,
              //         y: existingPosition.y,
              //         isCollapsed: false,
              //       };
              //       break;
              //     case "dailyInfoId":
              //       apiPayload.dailyInfo = {
              //         x: existingPosition.x,
              //         y: existingPosition.y,
              //         isCollapsed: false,
              //       };
              //       break;
              //     case "timeId":
              //       apiPayload.timeSchedule = {
              //         x: existingPosition.x,
              //         y: existingPosition.y,
              //         isCollapsed: false,
              //       };
              //       break;

              //     default:
              //       break;
              //   }
              //   try {
              //     if (Object.keys(apiPayload).length > 0) {
              //       const response = await this.$axios.$patch(
              //         `${this.$auth.$storage.getLocalStorage(
              //           "baseUrl"
              //         )}/dashboard/settings`,
              //         apiPayload
              //       );
              //       console.log("API response:", response.data);

              //     }
              //   } catch (error) {
              //     console.error("API call error:", error);
              //   }
              // }
            },
          })

          this.hiddenOriginalCard(cardId)
          $('body').append(clonedCard)
          this.initialCardPositions[cardId] = originalCard.offset()
          this.saveCardIntialPosition(this.initialCardPositions)
        }, 50)
      },
      hiddenOriginalCard(cardId) {
        const originalCard = $('#' + cardId)
        originalCard.css('visibility', 'hidden')
      },

      saveCardPositionsToStorage(object, cardId) {
        let positionObject = JSON.parse(localStorage.getItem('cardPositions'))
        if (Array.isArray(object)) {
          localStorage.setItem('cardPositions', JSON.stringify(object))
        } else if (positionObject) {
          const index = positionObject.findIndex((current) => current.id === cardId)
          if (index != -1) {
            positionObject.splice(index, 1, object)
          } else {
            positionObject.push(object)
          }
          localStorage.setItem('cardPositions', JSON.stringify(positionObject))
        } else {
          let temArray = []
          temArray.push(object)
          localStorage.setItem('cardPositions', JSON.stringify(temArray))
        }
      },
      saveCardIntialPosition(arrayObject) {
        const intialValue = JSON.parse(localStorage.getItem('intialCardPositions'))
        if (!intialValue) {
          localStorage.setItem('intialCardPositions', JSON.stringify(arrayObject))
        } else {
          if (!(intialValue.hasOwnProperty('goalId') && intialValue.hasOwnProperty('timeId') && intialValue.hasOwnProperty('dailyInfoId'))) {
            localStorage.setItem('intialCardPositions', JSON.stringify(arrayObject))
          }
        }
      },
      getCardIntialPosition() {
        return JSON.parse(localStorage.getItem('intialCardPositions'))
      },
      saveCardAfterPosition(arrayObject) {
        localStorage.setItem('afterCardPositions', JSON.stringify(arrayObject))
      },
      getCardAfterPosition() {
        return JSON.parse(localStorage.getItem('afterCardPositions'))
      },

      hiddenOriginalCardFromLocalStorage() {
        if (localStorage.getItem('cardPositions')) {
          const positionObject = JSON.parse(localStorage.getItem('cardPositions'))
          positionObject.forEach((cur) => {
            setTimeout(() => {
              this.hiddenOriginalCard(cur.id)
            }, 1000)
          })
        }
      },

      removeSigleCardPositionFromLocalStorage(cardId) {
        let positionObject = JSON.parse(localStorage.getItem('cardPositions'))
        const index = positionObject.findIndex((current) => current.id === cardId)
        positionObject.splice(index, 1)
        this.saveCardPositionsToStorage(positionObject)
      },
      //---------------HIDE CARD WHEN DIALOG GETS CLOSED---------------
      destroyCard(cardId) {
        const originalCard = $(`#${cardId}`)
        const clonedCard = $(`#${cardId}-cloned`)
        if (clonedCard.length) {
          const isCrossIcon = clonedCard.find('.gap-arrow-widgets-goal').attr('src') === require('@/assests/icons/close.svg')
          if (!isCrossIcon) {
            originalCard.css('visibility', 'visible')
            clonedCard.remove()
          }
        }
      },
      //-------------------RESET CARD POSITION-------------------------
      resetCardPosition(cardId) {
        this.removeSigleCardPositionFromLocalStorage(cardId)
        const originalCard = $(`#${cardId}`)
        const clonedCard = $(`#${cardId}-cloned`)
        if (clonedCard.length) {
          let initialPosition = this.getCardIntialPosition()[cardId]
          clonedCard.css({
            top: initialPosition.top + 'px',
            left: initialPosition.left + 'px',
            zIndex: '2',
          })

          const iconElement = clonedCard.find('.gap-arrow-widgets-goal')
          const closeIconSrc = require('@/assests/icons/close.svg')
          const arrowIconSrc = require('@/assests/icons/arrow-map-dashboard.svg')
          if (clonedCard.position().left === initialPosition.left && clonedCard.position().top === initialPosition.top) {
            iconElement.attr('src', arrowIconSrc)
          } else {
            iconElement.attr('src', closeIconSrc)
          }
        }
      },

      //---------------HIDE CARD WHEN DIALOG IS CLOSED---------------
      destroySingle(cardId) {
        const clonedCard = $(`#${cardId}-cloned`)
        clonedCard.addClass('hidden')
      },
      // moveCardToPosition(card, x, y) {
      //   card.style.left = 100 + 'px'
      //   card.style.top = 70 + 'px'
      // },
      //------------------SAVE CHANGES-----------------
      saveChanges() {
        this.showAndHideCloneCards();

        let positionObject = JSON.parse(localStorage.getItem('cardPositions'));

        if (positionObject) {
          positionObject = positionObject.map((item) => {
            item.isOpen = true;
            return item;
          });

          localStorage.setItem('cardPositions', JSON.stringify(positionObject));
        } else {
          console.error('No cardPositions found in localStorage');
        }

        let status = this.getMapWidgets;
        this.commitMapWidgets(!status);
      },
      //----------------CANCEL CHANGES---------------------
      // cancelChanges() {
      //   this.showAndHideCloneCards()
      //   let positionObject = JSON.parse(localStorage.getItem('cardPositions'))
      //   let middleCard=positionObject ? positionObject[1]:null;
      //    positionObject.filter((item,index)=>{
      //     if(item.isOpen==undefined || item.isOpen!=true){
      //       positionObject.splice(index, 1)
      //       const clonedCard = $(`#${item.id}-cloned`)
      //       clonedCard.addClass('hidden')
      //     }
      //   })
      //   localStorage.setItem('cardPositions', JSON.stringify(positionObject))
      //   if(middleCard && middleCard.isOpen==undefined){
      //     const clonedCard = $(`#${middleCard.id}-cloned`)
      //     clonedCard.addClass('hidden')
      //   }
      //   let status = this.getMapWidgets
      //   if (status == true) {
      //     this.commitMapWidgets(!status)
      //   } else {
      //     this.commitMapWidgets(status)
      //   }
      // },

      cancelChanges: function cancelChanges() {
          this.showAndHideCloneCards();
          var positionObject = JSON.parse(localStorage.getItem('cardPositions'));
          var middleCard = positionObject ? positionObject[1] : null;

          if (positionObject) {
              positionObject = positionObject.filter(function(item, index) {
                  if (item.isOpen == undefined || item.isOpen != true) {
                      var clonedCard = $("#".concat(item.id, "-cloned"));
                      clonedCard.addClass('hidden');
                      return false; // This will remove the item from the array
                  }
                  return false; // This will keep the item in the array
              });
          }
          if (this.getMapWidgets) {
            this.commitMapWidgets(false);
          }
          localStorage.removeItem('cardPositions');
          localStorage.removeItem('afterCardPositions');
          localStorage.setItem('getMapWidgets', JSON.stringify(false));
      },
      //--------------PASS ACTIVE ROUNDS DATA TO GAPTIME-MONITOR----------------
      passActiveRounds(data) {
        this.activeRoundsData = data
      },
      //--------------ON MAP CLICK-----------------
      mapClicked() {
        this.isSideBar = false
        this.isShow = false
      },
      //---------------SETTING PLAYER DATA-------------
      async getRoundDetails(playerData) {
        this.isSideBar = false
        this.isShow = false
        this.showGapCards = false
        if (playerData.roundId == undefined) {
          await this.setRoundId(playerData.roundId)
          this.playerData = playerData
          await this.setPlayerData(playerData)
          this.$store.commit('interactions/setApiResponse',false);
          this.isSideBar = true
        } else {
          this.isSideBar = true
          await this.setRoundId(playerData.roundId)
          this.playerData = playerData
          await this.setPlayerData(playerData)
          this.$store.commit('interactions/setApiResponse',false);
        }
      },
      //--------------TOGGLE PLAYER AND TEETIMES------------
      async playerAndTeetimeCardShow() {
        if (this.getTeetimesByRoundID() != '') {
          await this.setPlayerAndTeetimeCard('assigned')
        } else {
          await this.setPlayerAndTeetimeCard('notAssigned')
        }
      },
      //--------------HIDE WIDGETS-----------------
      hideWidgets() {
        this.isShow = !this.isShow
        this.isSideBar = false
        let status = this.getMapWidgets
        if (status == true) {
          this.commitMapWidgets(!status)
        } else {
          this.commitMapWidgets(status)
        }
      },
      showAndHideCloneCards(togglevalue) {
        const cardIds = ['dailyInfoId', 'timeId', 'goalId']
        let initialPosition = this.getCardIntialPosition()
        if (initialPosition) {
          cardIds.forEach((cur) => {
            const clonedCard = $(`#${cur}-cloned`)
            if (Math.round(clonedCard.position().left) === Math.round(initialPosition[cur].left) && Math.round(clonedCard.position().top) === Math.round(initialPosition[cur].top)) {
              clonedCard.addClass('hidden')
            }
          })
        }
      },
    },
  }
  </script>

  <style>
  .slide-fade-enter-active {
    transition: all 5s ease-out;
  }

  .slide-fade-leave-active {
    transition: all 0.2s cubic-bezier(3, 0.3, 3, 0.3);
  }

  .slide-fade-enter-from,
  .slide-fade-leave-to {
    transform: translatex(70px);
    opacity: 0;
  }

  .flexbox {
    display: flex;
    /* margin-bottom: 335px !important; */
    justify-content: space-between;
    width: 100%;
    justify-content: flex-end !important;
    overflow: hidden;
    margin: 0 auto;
    /* padding: 15px; */
  }
  .hidden-box {
    display: none !important;
  }
  .hide-draggables {
    display: none !important;
  }

  .ui-draggable {
    z-index: 1 !important;
  }

  .flexbox .table {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    /* max-width: 300px; */
    /* background-color: blue; */
    /* padding: 15px; */
  }
  .section-2 {
    background: #353535;
    box-shadow: 0px 0px 5px 5px rgba(0, 0, 0, 0.25);
    border-radius: 10px;
    z-index: 1;
    display: flex;
    position: absolute;
    top: 80px !important;
    height: 80vh;
    /* width: 650px; */
    padding: 10px;
    left: 440px;
    flex-direction: column;
    justify-content: space-between;
  }
  .section-2 .drop-goals {
    width: 650px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    position: relative;
  }

  .section-2 #dailyInfoId {
    width: 50% !important;
    border-radius: 15px;
    /* overflow: hidden; */
    /* position: relative; */
    position: absolute;
  }
  .section-1 {
    z-index: 1;
    position: absolute;
    height: 40vh;
    width: 650px;
    display: flex;
    top: 80px;
    left: 0;
  }
  .hideSection {
    visibility: hidden;
  }
  .hideWidgets {
    display: none;
  }
  .cloned-card.hidden {
    display: none;
  }
  /* .flexbox .table .site {
      padding: 15px 25px;
      background-color: brown;
      cursor: pointer;
      margin-bottom: 15px;
      } */
  </style>
