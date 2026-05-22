<template>
  <div class="sidebar-module-main">
    <!-- View Round Widget Start -->
    <div class="view-round-widget">
      <el-row :gutter="10" class="settings-round-row mt-2">
        <el-col :xs="20" :sm="20" :md="20" :lg="20" :xl="20">
          <div class="grid-content bg-purple">
            <div class="tags">
              <div class="round-view tags-trackmap">
                <div class="round-main-boxes">
                  <div class="round-number-boxes">
                    <div class="test trackmap-round-box-main" :class="{ 'circle-tag': !isCartPrimary }"
                         :style="`background:${this.primaryColor}`">
                      <span class="trackmap-phone-main track-round-first" v-if="isAppPrimary"
                            style="background-color: #313131 !important">
                        <img src="@/assests/icons/phone.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-first" v-if="isProjectedPrimary"
                            style="background-color: #313131 !important">
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-first" v-if="isProblemPrimary"
                            style="background-color: #E93939 !important">
                        <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                      </span>
                      <span>{{ primaryTag }}</span>
                    </div>
                  </div>
                </div>
                <p class="text-white tags-text">Primary</p>
                <div class="instlye-16 d-flex switch" style="align-items: center; justify-content: space-around">
                  <label class="switch">
                    <input type="checkbox" name="switchTrackmap" :checked="isTag.primary"
                           @change="switchStatus('primary')" />
                    <span class="slider round text-center switch-btn">
                      <span class="switch-button-tee-trackmap-on" v-if="isTag.primary">On</span>
                      <span class="switch-button-tee-trackmap-off" v-else>Off</span>
                    </span>
                  </label>
                </div>
              </div>

              <div v-if="isSecondary" class="round-view tags-trackmap">
                <div class="round-main-boxes">
                  <div class="round-number-boxes">
                    <div class="trackmap-round-box" :class="{ 'circle-tag': !isCartSecondary }"
                         :style="`background:${this.secondaryColor}`">
                      <span class="trackmap-phone-main track-round-second" v-if="isAppSecondary"
                            style="background-color: #313131 !important">
                        <img src="@/assests/icons/phone.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-second" v-if="isProjectedSecondary"
                            style="background-color: #313131 !important">
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-second" v-if="isProblemSecondary"
                            style="background-color: #E93939 !important">
                        <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                      </span>
                      <span>{{ secondaryTag }}</span>
                    </div>
                  </div>
                </div>
                <p class="text-white">Secondary</p>
                <div class="instlye-16 d-flex switch" style="align-items: center; justify-content: space-around">

                  <label class="switch">
                    <input type="checkbox" name="switchTrackmap" :checked="isTag.secondary"
                           @change="switchStatus('secondary')" />
                    <span class="slider round text-center switch-btn">
                      <span class="switch-button-tee-trackmap-on" v-if="isTag.secondary">On</span>
                      <span class="switch-button-tee-trackmap-off" v-else>Off</span>
                    </span>
                  </label>
                </div>
              </div>

              <div v-if="isTertiary" class="round-view tags-trackmap">
                <div class="round-main-boxes">
                  <div class="round-number-boxes">
                    <div class="trackmap-round-box" :class="{ 'circle-tag': !isCartTertiary }"
                         :style="`background:${this.tertiaryColor}`">
                      <span class="trackmap-phone-main track-round-third" v-if="isAppTertiary"
                            style="background-color: #313131 !important">
                        <img src="@/assests/icons/phone.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-third" v-if="isProjectedTertiary"
                            style="background-color: #313131 !important">
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-third" v-if="isProblemTertiary"
                            style="background: #e93939">
                        <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                      </span>
                      <span>{{ tertiaryTag }}</span>
                    </div>
                  </div>
                </div>
                <p class="text-white tags-text">Tertiary</p>
                <div class="instlye-16 d-flex switch" style="align-items: center; justify-content: space-around">
                  <label class="switch">
                    <input type="checkbox" name="switchTrackmap" :checked="isTag.tertiary"
                           @change="switchStatus('tertiary')" />
                    <span class="slider round text-center switch-btn">
                      <span class="switch-button-tee-trackmap-on" v-if="isTag.tertiary">On</span>
                      <span class="switch-button-tee-trackmap-off" v-else>Off</span>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xs="10" :sm="10" :md="10" :lg="10" :xl="10" class="donut-main-track p-0 m-0">
          <div class="grid-content bg-purple-light">
            <PaceWheel :tag-sidbar-header-data="tagSidebarHeaderData" />
            <div class="text-center">
              <p class="m-0 round-text">
                <strong>{{ paceText }}</strong><br /><small>{{ isProblem }}</small>
              </p>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import PaceWheel from '../../charts/trackmapPaceWheel.vue'

export default {
  props: {
    tagSidebarHeaderData: {
      type: Object,
      default: null,
    },
  },
  computed: {
    getTagSideBarHeader() {
      return this.tagSidebarHeaderData
    },
    isTag() {
      return this.$store.getters['trackMap/getTrackmapSwitch']
    },
    isSecondary() {
      return this.tagSidebarHeaderData?.tags?.find((item) => item.isSecondary === true)
    },
    isTertiary() {
      return this.tagSidebarHeaderData?.tags?.find((item) => item.isTertiary === true)
    },
    paceColor() {
      return this.getTagSideBarHeader ? (this.getTagSideBarHeader.pace ? this.getTagSideBarHeader.pace.color : '') : ''
    },
    paceText() {
      return this.getTagSideBarHeader ? (this.getTagSideBarHeader.pace ? this.getTagSideBarHeader.pace.text : '') : ''
    },
    isProblem() {
      return this.getPlayerData ? (this.getPlayerData.isProblem === true ? 'Problem Group' : '  ') : ' '
    },
    primaryTag() {
      let tag = []
      if (this.getTagSideBarHeader) {
        tag = this.getTagSideBarHeader.tags.filter((item) => {
          if (item.primary === true) {
            this.isCartPrimary = item.isCart
            this.primaryColor = item.color
            this.isAppPrimary = item.isApp
            this.isProjectedPrimary = item.isProjected
            this.isProblemPrimary = item.isProblem
            return item
          }
        })
      }
      return tag?.[0] ? tag[0]?.tag : 'NA'
    },
    secondaryTag() {
      let tag = []
      if (this.getTagSideBarHeader) {
        tag = this.getTagSideBarHeader.tags.filter((item) => {
          if (item.isSecondary === true && item.isTertiary === false) {
            this.isCartSecondary = item.isCart
            this.secondaryColor = item.color
            this.isAppSecondary = item.isApp
            this.isProjectedSecondary = item.isProjected
            this.isProblemSecondary = item.isProblem
            return item
          }
        })
      }
      return tag?.[0] ? tag[0]?.tag : 'NA'
    },
    tertiaryTag() {
      let tag = []
      if (this.getTagSideBarHeader) {
        tag = this.getTagSideBarHeader.tags.filter((item) => {
          if (item.isTertiary === true) {
            this.isCartTertiary = item.isCart
            this.tertiaryColor = item.color
            this.isAppTertiary = item.isApp
            return item
          }
        })
      }
      return tag?.[0] ? tag[0]?.tag : 'NA'
    },
  },
  mounted() {},
  data() {
    return {
      isCartPrimary: '',
      isAppPrimary: '',
      isProjectedPrimary: '',
      isProblemPrimary: '',
      isCartSecondary: '',
      isAppSecondary: '',
      isProjectedSecondary: '',
      isProblemSecondary: '',
      isCartTertiary: '',
      isAppTertiary: '',
      isProjectedTertiary: '',
      isProblemTertiary: '',
      primaryColor: '',
      secondaryColor: '',
      tertiaryColor: '',
      collapse: false,
      isShowIncomplete: false,
      isShowDetach: false,
      isShowShare: false,
      isButtonDisabled: true,
      shareMails: [],
      shareInfoCounter: 1,
      isSendDisabled: true
    }
  },
  methods: {
    //----------------------SWITCH TAGS FOR LINES---------------------
    async switchStatus(data) {
      await this.$store.dispatch('trackMap/setSwitchStatus', data)
    },
  },
  components: {
    PaceWheel,
  },
}
</script>

<style>
.circle-tag {
  border-radius: 28px !important;
}

.add-share {
  margin-bottom: 9px !important;
}

.button-text {
  margin-left: 8px;
}

.flex-btn {
  display: flex;
  justify-content: center;
  align-items: center;
}

.el-button-share {
  background: #89bf40;
  border-radius: 4px;
  cursor: pointer;
}

.disabled-button {
  background-color: #6d6d6d;
  /* Disabled background color */
  cursor: not-allowed;
  /* Change cursor when disabled */
}

.disabled-button:hover {
  background-color: #6d6d6d;
  /* Disabled background color */
  cursor: not-allowed;
  /* Change cursor when disabled */
}
.switch-button-tee-trackmap-on{
  position: relative !important;
  top: 3px !important;
  font-size: 10px !important;
  font-weight: 100;
  right: 10px;
}
.switch-button-tee-trackmap-off{
  position: relative !important;
  top: 3px !important;
  font-size: 10px !important;
  font-weight: 100;
  left: 10px;
}
.detach-icon{
  width: 15px;
}
</style>
