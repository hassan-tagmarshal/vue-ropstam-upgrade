<template>
  <div class="player-assistance-widget" @dragover.stop>
    <!-- Player Assistance Popover  Start -->
    <template v-if="seen == false">
      <div class="highlighted-player-assistance-widget p-0" id="hide"> </div>
    </template>
    <!-- Player Assistance  Popover  Ends -->

    <!-- Player Assistance Widget Start -->
    <Transition duration="150" name="nested">
      <div class="bar-main-show highlighted-text-assistance" v-show="isShow">
        <!-- Player Assistance Popover Start -->

        <div class="settings-round">
          <p>Player Assistance</p>
          <img src="~@/assests/icons/close.svg" alt="" class="img-fluid" @click="isShow = !isShow" />
        </div>
        <div class="auto-assigned-player">
          <el-select ref="mySelect" v-model="value" @change="setNote()" placeholder="--Please Select--" class="w-100 assistance-selector">
            <el-option v-for="item in getMarshalNoteTemplates" :key="item.note" :label="item.note" :value="item.note"> </el-option>
          </el-select>
          <el-input type="textarea" placeholder="Start typing..." class="assistance-selector" v-model="marshalNote.note" maxlength="150" show-word-limit> </el-input>
        </div>
        <div class="players-values">
          <el-button type="info" class="remove-player-highlighted-exit" @click=";(isShow = !isShow), resetSelect()">Exit</el-button>
          <el-button type="success" @click="createMarshalNote(), (isShow = !isShow)" class="edit-player-changes"
            ><img src="~@/assests/icons/save-changes.svg" alt="" />
            Add Note
          </el-button>
        </div>
      </div>
    </Transition>
    <!-- Player Assistance Popover  Ends -->

    <!-- Player Assistance Quick Interaction Start -->
    <Transition duration="150" name="nested">
      <div class="bar-main-show highlighted-text-assistance" v-show="isShowQuickInteraction">
        <!-- Player Assistance Popover Start -->

        <div class="settings-round">
          <p>Player Assistance</p>
          <img src="~@/assests/icons/close.svg" alt="" class="img-fluid" @click="isShowQuickInteraction = !isShowQuickInteraction" />
        </div>
        <div class="auto-assigned-player">
          <el-select v-model="value" @change="setNote()" placeholder="--Please Select--" class="w-100 assistance-selector">
            <el-option v-for="item in getMarshalNoteTemplates" :key="item.note" :label="item.note" :value="item.note"> </el-option>
          </el-select>
        </div>
        <div class="players-values">
          <el-button type="info" class="remove-player-highlighted-exit" @click="isShowQuickInteraction = !isShowQuickInteraction">Exit</el-button>
          <el-button type="success" @click="createMarshalNote(), (isShowQuickInteraction = !isShowQuickInteraction)" class="edit-player-changes"
            ><img src="~@/assests/icons/save-changes.svg" alt="" />
            Save Changes
          </el-button>
        </div>
      </div>
    </Transition>
    <!-- Player Assistance Quick Interaction  Ends -->

    <!-- Player Assistance Mains Start -->
    <div class="sidebar-module-main bar-main">
      <div class="players-round-left">
        <p>Player Assistance</p>
      </div>

      <el-row :gutter="10" class="players-assistance-row">
        <el-col :xs="24" :sm="24" :md="12" :lg="10" :xl="10">
          <div class="grid-content bg-purple players-time-assistance">
            <el-button type="success" class="edit-player-assistance w-100 m-0" @click="openInteraction('interaction')"
              ><img src="~@/assests/icons/edit.svg" alt="" />
              Interaction
            </el-button>
            <img src="~@/assests/icons/line.svg" alt="" />
            <el-button type="info" class="edit-player-quick w-100 m-0" @click="createMarshalNote(), (quick = true)"> Quick Interaction</el-button>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="10" :lg="14" :xl="14" class="players-assistance-info">
          <div class="grid-content bg-purple start-info-assistance players-details-assistance">
            <p v-for="(item, index) in getMarshalNotesByRoundId" :key="index">
              <span class="interactions-list">
                <div class="interaction-dot" :style="{ 'background-color': item.color }"></div>
                <b>{{ item.time ? item.time.substring(0, 5) : '' }} [ {{ item.marshal }} ]</b>
              </span>
              <span>{{ item.note }}</span>
            </p>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- Player Assistance Widget Ends -->
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'
import { reactive } from 'vue'
import { mapGetters } from 'vuex'
import { checkVisibility } from '@/utils/helpers'

export default {
  props: {
    playerAssistanceToggle: {
      type: Boolean,
      default: true,
    },
    playerData: {
      type: Object,
      default: null,
    },
    marshalNotesByRoundIdData: {
      type: Object,
      default: null,
    },
    marshalNoteTemplatesData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: false,
      async handler(newValue, oldValue) {
        await this.updateData(newValue)
      },
    },
    playerAssistanceToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, 'Player Assistance')
      },
    },
    marshalNotesByRoundIdData: {
      handler(newValue, oldValue) {
        this.marshalNotesByRoundId = newValue
      },
    },
    marshalNoteTemplatesData: {
      handler(newValue, oldValue) {
        this.marshalNoteTemplates = newValue
      },
    },
  },
  mounted() {
    this.seen = checkVisibility(this.getWidgetOrder, 'Player Assistance')
    this.setMarshalNotesByRoundId();
  },
  computed: {
    ...mapGetters('tagSideBar', ['getWidgetOrder', 'getRoundId']),
    getToggleDragableCards() {
      return this.$store.getters['tagSideBar/getToggleDragableCards']
    },
    getMarshalNotesByRoundId() {
      if (Array.isArray(this.marshalNotesByRoundId) && this.marshalNotesByRoundId.length > 0) {
        return this.marshalNotesByRoundId
      }
      return []
    },
    getMarshalNoteTemplates() {
      return this.marshalNoteTemplates
    },
  },

  data() {
    return {
      mySelect: true,
      marshalNotesByRoundId: '',
      marshalNoteTemplates: '',
      seen: true,
      marshalNote: reactive({
        type: '',
        round: '',
        device: '',
        fix: '',
        marshal: '',
        note: '',
        time: '',
      }),
      isShow: false,
      isShowQuickInteraction: false,
      value: '',
      textarea: '',
      quick: false,
    }
  },
  methods: {
    async updateData(newData) {
      // await this.setMarshalNoteTemplates();
    },
    //--------------Get Marshal NotesByRoundId---------------
    async setMarshalNotesByRoundId() {
      let id = this.getRoundId
      if (id == undefined || id == null || id == '') {
        this.marshalNotesByRoundId = []
        return
      }
      this.marshalNotesByRoundId = []
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/marshalNotesByRoundId/${id}`)

        this.marshalNotesByRoundId = !res || res.message ? [] : res
        
      } catch (error) {
        console.error('Error fetching marshal notes by round ID:', error)
        this.marshalNotesByRoundId = []
      }
    },
    //--------------Get Marshal Note Templates-------------------
    // async setMarshalNoteTemplates(){
    // try{
    //     const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/marshalNotesTemplates`);
    //     this.marshalNoteTemplates=res;
    // }catch(error){
    // }
    // },
    //--------------Create Marshal Note Template----------------------
    async storeMarshalNote(data) {
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/createMarshalNote`, data)
      } catch (error) {}
    },
    //------------ CREATE MARSHAL NOTE -----------------
    async createMarshalNote() {
      let time = await this.timeNow()
      this.marshalNote.type = this.value
      this.marshalNote.time = time
      this.marshalNote.device = this.playerData.deviceId
      this.marshalNote.fix = '637ddf5968bddc28cbf7b258'
      this.marshalNote.round = this.getRoundId
      this.marshalNote.marshal = this.$auth.$storage.getLocalStorage('user').name
      let successMsg = 'Interaction Recorded'
      if (this.quick == true) {
        this.marshalNote.note = ''
        this.quick = false
        successMsg = 'Quick Interaction Recorded'
      }
      await this.storeMarshalNote(this.marshalNote)
      await this.setMarshalNotesByRoundId()
      this.$vToastify.success(successMsg)
      this.resetSelect()
    },
    resetSelect() {
      this.value = ''
      this.marshalNote.note = ''
    },
    //------------ CURRENT TIME -----------------
    timeNow() {
      const today = new Date()
      const time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds()
      return time
    },
    //----------SET INTERACTION NOTE----------------
    setNote() {
      this.marshalNote.note = this.value
    },
    //----------- OPEN INTERACTIONS -----------------
    openInteraction(status) {
      if (status == 'interaction') {
        this.isShow = !this.isShow
      } else if (status == 'quick-interaction') {
        this.isShowQuickInteraction = !this.isShowQuickInteraction
      }
    },
  },
  components: {},
}
</script>

<style>
.nested-enter-active,
.nested-leave-active {
  transition: all 0.1s ease-in-out;
}

/* delay leave of parent element */
.nested-leave-active {
  transition-delay: 0.1s;
}

.nested-enter-from,
.nested-leave-to {
  transform: translateY(30px);
  opacity: 0;
}

/* we can also transition nested elements using nested selectors */
.nested-enter-active .inner,
.nested-leave-active .inner {
  transition: all 0.1s ease-in-out;
}

/* delay enter of nested element */
.nested-enter-active .inner {
  transition-delay: 0.1s;
}

.nested-enter-from .inner,
.nested-leave-to .inner {
  transform: translateX(30px);
  /*
  	Hack around a Chrome 96 bug in handling nested opacity transitions.
    This is not needed in other browsers or Chrome 99+ where the bug
    has been fixed.
  */
  opacity: 0.001;
}
</style>
