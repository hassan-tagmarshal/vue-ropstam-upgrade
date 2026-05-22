<template>
  <div class="sidebar-module-main" @dragover.stop>
    <!-- View Round Widget Start -->
    <div class="view-round-widget">
      <div class="settings-round">
        <Transition name="bounce">
          <img v-if="image" :key="image.id" @click="switchImage(), dragToggle()" :src="image.src" alt="image.alt"
            class="img-fluid" width="21" height="21" />
        </Transition>
        <Transition name="bounce">
          <img :key="images[1].id" @click="close()" :src="images[1].src" :alt="images[1].alt" class="img-fluid"
            width="21" height="21" />
        </Transition>

      </div>
      <!-- {{ this.tagColor }} -->
      <el-row :gutter="10" class="settings-round-row">
        <el-col :xs="14" :sm="14" :md="14" :lg="14" :xl="14">
          <div class="grid-content bg-purple" style="position: relative !important">
            <div class="round-view view-next">
              <div class="round-main-box">
                <div class="round-number">
                  <div class="round-box"
                    :style="[{ 'background-color': tagColor + ' !important' }, { 'border-radius': isCart == false ? '100%' : '0%' }]">
                    <template v-if="isLoading">
                      <LoaderIcon />
                    </template>
                    <template v-else>
                      <template v-for="(i, index) in getTagSideBarHeader.tags">
                        <template>
                          <span v-if="i.primary && isRoundId == true">{{ i.tag }}</span>
                        </template>
                      </template>
                      <span v-if="isRoundId == false">{{ playerData.tag }}</span>
                    </template>
                  </div>
                </div>
                <div v-if="isRoundId == false" style="background: #87ab32"></div>
                <div v-if="problem" class="box-img" style="background: #e93939 !important">
                  <img src="~@/assests/icons/problem.svg" alt=""
                    style="width: 24px !important; height: 24px !important;" />
                </div>
                <div v-else-if="isProjected" class="box-img" style="background-color: #313131 !important">
                  <img src="~@/assests/icons/projected.svg" alt="" />
                </div>
                <div v-else-if="isApp" class="box-img" style="background-color: #313131 !important">
                  <img src="~@/assests/icons/phone.svg" alt="" />
                </div>
              </div>
              <div>
                <p class="round-text" :class="{ 'm-0': this.getPlayerData ? this.getPlayerData.isProblem : false }">
                  <span v-if="isRoundId == false">Inactive</span>
                  <span v-else>{{ paceText }}</span>
                  <br />
                </p>
                <small class="round-text-small">{{ isProblem }}</small>
              </div>
            </div>
            <div class="round-view mb-3">
              <template v-for="(i, index) in getTagSideBarHeader.tags">
                <div class="round-main-boxes" style="height: 50px">
                  <template v-if="i.isSecondary || i.isTertiary">
                    <div v-if="i.isProblem" class="box-img-small" style="background: #e93939">
                      <img src="~@/assests/icons/problem.svg" alt="" width="12" height="12" />
                    </div>
                    <div v-else-if="i.isProjected" class="box-img-small" style="background-color: #313131 !important">
                      <img src="~@/assests/icons/projected.svg" alt="" />
                    </div>
                    <div v-else-if="i.isApp" class="box-img-small" style="background-color: #313131 !important">
                      <img src="~@/assests/icons/phone.svg" alt="" />
                    </div>
                    <div v-if="!i.isProjected && !i.isApp && !i.isProblem" class="mt-3"></div>
                    <div class="round-number-boxes">
                      <div class="round-box"
                        :style="[{ 'background-color': i.color + ' !important' }, { 'border-radius': i.isCart == false ? '100%' : '' }]">
                        <span>{{ i.tag }}</span>
                      </div>
                    </div>
                  </template>
                </div>
              </template>
            </div>
          </div>
        </el-col>
        <el-col :xs="10" :sm="10" :md="10" :lg="10" :xl="10" class="donut-main">
          <div class="grid-content bg-purple-light">
            <DonutChart :headerResponse="headerResponse" :player-data="playerData" />
          </div>
        </el-col>
      </el-row>

      <div class="round-button" v-if="isRoundId">
        <el-button class="w-100" @click="redirect()"> <img src="~@/assests/icons/round-view.svg" alt="" /> View Round
        </el-button>
      </div>
    </div>
    <!-- View Round Widget Ends -->
  </div>
</template>



<script>
import '../../../assests/css/sidebar-module.css'
import LoaderIcon from '~/components/svgs/LoaderIcon'
import DonutChart from '../../charts/donut-chart.vue'
import { mapGetters, mapMutations } from 'vuex'
export default {
  props: {
    playerData: {
      type: Object,
      default: null,
    },
    headerResponseData: {
      type: Object,
      default: null,
    },
    allowLoader: {
      type: Boolean,
      default: null
    }
  },
  watch: {
    playerData: {
      immediate: true,
      async handler(newValue, oldValue) {
        if (oldValue != undefined) {
          this.oldTag = oldValue.tag
        }
        // await this.updateData()
      },
    },
    allowLoader: {
      immediate: true,
      handler(newValue) {
        this.isLoading = newValue;
      },
    },
    getMainTagSidebar: {
      immediate: true,
      handler(newValue, oldValue) {
        this.switchImage()
      },
    },
    headerResponseData: {
      immediate: true,
      handler(newValue, oldValue) {
        this.headerResponse = newValue
        this.headerData = newValue
        if (newValue) {
          this.isLoading = false;
        }
      },
    },
  },
  computed: {
    ...mapGetters('tagSideBar', ['getMainTagSidebar', 'getRoundId']),
    isCart() {
      if (this.getTagSideBarHeader && Array.isArray(this.getTagSideBarHeader.tags)) {
        const primaryTag = this.getTagSideBarHeader.tags.find(tag => tag.primary);
        if (primaryTag && typeof primaryTag.isCart !== 'undefined') {
          return primaryTag.isCart;
        }
      }
      return this.playerData ? this.playerData.isCart : true
    },
    isProjected() {
      return this.playerData ? this.playerData.isProjected : true
    },
    isApp() {
      return this.playerData ? this.playerData.isApp : true
    },
    problem() {
      return this.playerData ? this.playerData.isProblem : true
    },
    getTagSideBarHeader() {
      return this.headerData
    },
    getPlayerData() {
      return this.playerData
    },
    isRoundId() {
      if (this.playerData != undefined && this.playerData.roundId == undefined) {
        return false
      } else {
        return true
      }
    },
    isProblem() {
      return this.getPlayerData ? (this.getPlayerData.isProblem == true ? 'Pace Disruptor' : '') : ' '
    },
    tag() {
      return this.getPlayerData ? this.getPlayerData.tag : 'NA'
    },
    tagColor() {
      return this.isRoundId === false ? '#313131' : (this.playerData ? this.playerData.color : '')
    },
    paceText() {
      return this.headerData.pace ? this.headerData.pace.text : ''
    },
  },
  data() {
    return {
      headerResponse: '',
      check: false,
      oldTag: '',
      tagSidbarHeaderData: '',
      headerData: '',
      isLoading: false,
      boxColor: '',
      index: 1,
      image: null,
      images: [
        {
          id: 1,
          src: require('../../../assests/icons/settings.svg'),
          alt: '',
        },
        {
          id: 2,
          src: require('../../../assests/icons/close.svg'),
          alt: '',
        },
      ],
    }
  },
  methods: {
    ...mapMutations('tagSideBar', ['setMainTagSidebar']),
    ...mapMutations('trackMap', ['setRoundId']),

    //-----------------------Toggle Draggable-------------------------
    dragToggle() {
      this.$emit('dragToggle')
    },
    //------------------------Switch Image-----------------------------
    switchImage() {
      if (this.index == 0) {
        this.image = null
        this.index = 1
      } else if (this.index == 1) {
        this.image = this.images[0]
        this.index = 0
      }
    },
    //-----------------Redirect To The Trackmap------------------------
    redirect() {
      let roundId = this.playerData.roundId
      if (roundId) {
        let route = this.$router.resolve({
          path: `/trackmap/${this.playerData.roundId}`,
        })
        window.open(route.href)
      } else {
        console.log('missing roundID')
      }
    },

    close() {
      this.$emit('close')
    },
    //------------------UPDATE--------------
    updateData() {
      this.isLoading = true;
    },
  },
  components: {
    LoaderIcon,
    DonutChart,
  },
}
</script>