<template>
  <div class="player-assistance-widget" @dragover.stop>
    <!-- Player Assistance Mains Start -->
    <div class="sidebar-module-main-trackmap bar-main">
      <div class="players-round-left">
        <p>Player Assistance </p>
      </div>
      <el-row :gutter="10" class="players-assistance-row">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="players-assistance-trackmap">
          <div class="grid-content bg-purple start-info-assistance players-details-assistance">
            <template v-if="getMarshalNotesByRoundId">
              <div>
                <p v-for="(item, index) in getMarshalNotesByRoundId" :key="index" class="player-assistance-data">
                  <span>
                    <img v-if="item.color == '#E93939'" src="~@/assests/icons/player-shadow-red.svg" alt="" />
                    <img v-else src="~@/assests/icons/player-shadow-green.svg" alt="" />
                    <b>{{ item.time }} [ {{ item.marshal }} ]</b>
                  </span>
                  <span>{{ item.note }}</span>
                </p>
              </div>
            </template>
            <template v-else>
              <div>
                <p class="text-white text-center no-data"> No Interactions Recorded</p>
              </div>
            </template>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- Player Assistance Widget Ends -->
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'
import { mapActions, mapGetters } from 'vuex'

export default {
  props: {
    playerData: {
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
  },
  mounted() {
    this.getMarshalNotesDataByRoundId()
  },
  computed: {
    ...mapGetters('tagSideBar', ['getWidgetOrder']),
    getRoundId() {
      return this.$route.params.id ? this.$route.params.id : ''
    },
    getToggleDragableCards() {
      return this.$store.getters['tagSideBar/getToggleDragableCards']
    },
    getMarshalNotesByRoundId() {
      return this.marshalNotes
    },
    getMarshalNoteTemplates() {
      return this.$store.getters['tagSideBar/getMarshalNoteTemplates']
    },
  },

  data() {
    return {
      marshalNotes: '',
      seen: true,
      isShow: false,
      value: '',
      textarea: '',
    }
  },
  methods: {
    ...mapActions('tagSideBar', ['setMarshalNotesByRoundId', 'setMarshalNoteTemplates']),
    //------------UPDATE DATA-------------------------
    async updateData(newData) {
      await this.setMarshalNotesByRoundId('')
      await this.setMarshalNoteTemplates()
      this.checkVisibility()
    },
    //------------VISIBILITY-------------------------
    checkVisibility() {
      this.seen = this.getWidgetOrder[2] ? this.getWidgetOrder[2].visible : true
    },
    //--------------Get Marshal NotesByRoundId---------------
    async getMarshalNotesDataByRoundId() {
      let id = this.getRoundId
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/marshalNotesByRoundId/${id}`)
        this.marshalNotes = res
      } catch (error) {}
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
