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
                      <span class="trackmap-phone-main track-round-first" v-if="isProblemPrimary"
                        style="background-color: #E93939 !important">
                        <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-first" v-else-if="isProjectedPrimary"
                        style="background-color: #313131 !important">
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-first" v-else-if ="isAppPrimary"
                        style="background-color: #313131 !important">
                        <img src="@/assests/icons/phone.svg" alt="" />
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
              <!-- <p style="color: white">{{isSecondary}}</p> -->
              <div v-if="isSecondary" class="round-view tags-trackmap">
                <div class="round-main-boxes">
                  <div class="round-number-boxes">
                    <div class="trackmap-round-box" :class="{ 'circle-tag': !isCartSecondary }"
                      :style="`background:${this.secondaryColor}`">
                      <span class="trackmap-phone-main track-round-second" v-if="isProblemSecondary"
                        style="background-color: #E93939 !important">
                        <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-second" v-else-if="isProjectedSecondary"
                        style="background-color: #313131 !important">
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-second" v-else-if="isAppSecondary"
                        style="background-color: #313131 !important">
                        <img src="@/assests/icons/phone.svg" alt="" />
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
                      <span class="trackmap-phone-main track-round-third" v-if="isProblemTertiary"
                        style="background: #e93939">
                        <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-third" v-else-if="isProjectedTertiary"
                        style="background-color: #313131 !important">
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span class="trackmap-phone-main track-round-third" v-else-if="isAppTertiary"
                        style="background-color: #313131 !important">
                        <img src="@/assests/icons/phone.svg" alt="" />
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
            <PaceWheel :tagSidbarHeaderData="tagSidbarHeaderData" />
            <div class="text-center">
              <p class="m-0 round-text">
                <strong>{{ paceText }}</strong><br /><small>{{ isProblem }}</small>
              </p>
            </div>
          </div>
        </el-col>
      </el-row>

      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="actions-wrapper " v-show="!isShowIncomplete && !isShowDetach">
            <small class="ps-1">Actions:</small><br />
            <div class="round-button actions-incomplete pt-1 pb-1 mt-1 w-100">
              <el-col :xs="14" :sm="14" :md="14" :lg="14" :xl="14">
                <p class="actions-incomplete-text mt-3">Mark round as Incomplete</p>
              </el-col>
              <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                <el-button class="w-30 p-2" @click="isShowIncomplete = true"><img src="~@/assests/icons/round-view.svg"
                    alt="" /> Incomplete</el-button>
              </el-col>
            </div>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mt-2">
          <div class="actions-wrapper" v-show="!isShowIncomplete && !isShowShare && !isShowDetach">
            <div class="round-button actions-incomplete pt-1 pb-1 w-100">
              <el-col :xs="23" :sm="23" :md="23" :lg="23" :xl="23">
                <p class="actions-incomplete-text mt-3">Share round info</p>
              </el-col>
              <el-col :xs="7" :sm="7" :md="7" :lg="7" :xl="7">
                <el-button class="w-30 p-2 el-button-share" @click="isShowShare = true" :disabled="isButtonDisabled"
                  :class="{ 'disabled-button': isButtonDisabled }">
                  <span class="flex-btn">
                    <img src="~@/assests/icons/add.svg" alt="" class="button-icon" />
                    <span class="button-text">Share</span>
                  </span>
                </el-button>
              </el-col>
            </div>
          </div>

          <!-- SHARE ROUND INFO -->
          <div v-show="isShowShare" class="share-round-info">
            <el-row class="share-round-info-row">
              <el-col :span="24" class="mb-0">
                <p class="text-white text-start">Share round info</p>
                <hr class="share-row" />
              </el-col>
              <template v-for="(item, index) in shareInfoCounter">
                <el-col :span="24" class="mb-3 add-mail">
                  <el-input v-model="shareMails[item]" v-bind:value="shareMails[item]" style="width: 90%"
                    placeholder="Enter Email Address"></el-input>
                  <el-button v-if="index !== shareInfoCounter - 1" class="add-share">
                    <img @click="deleteToShareMails(item, index)" class="add-img" src="~@/assests/icons/Vector.svg"
                      alt="" />
                  </el-button>
                  <!-- <span>{{ item }} --- {{ shareInfoCounter }}</span> -->
                  <el-button v-if="item == shareInfoCounter" class="add-share">
                    <img @click="addToShareMails" class="add-img" src="~@/assests/icons/add.svg" alt="" />
                  </el-button>
                </el-col>
              </template>
            </el-row>
            <el-row>
              <div class="players-values-confirm">
                <el-button class="cancel-share"
                  @click="; (isShowShare = !isShowShare), closeShareRound()">Cancel</el-button>
                <el-button type="danger" class="send-share" @click="sendInfo()"> <img
                    src="~@/assests/icons/trackmap-send.svg" alt="" />Send </el-button>
              </div>
            </el-row>
          </div>
          <!-- END SHARE ROUND INFO -->
        </el-col>

        <!-- DETACH ROUND -->
        <el-col>
          <div class="detach-actions-wrapper" v-if="!isShowIncomplete && !isShowShare && !isShowDetach && isSecondary">
            <div class="round-button actions-incomplete pt-1 pb-1 w-100">
              <el-col :xs="23" :sm="23" :md="23" :lg="23" :xl="23">
                <p class="actions-incomplete-text mt-3">Detach Rounds</p>
              </el-col>
              <el-col :xs="7" :sm="7" :md="7" :lg="7" :xl="7">
                <el-button class="w-30 p-2 el-button-share" @click="confirmDetach">
                  <span class="flex-btn">
                    <img src="~@/assests/icons/unlink.svg" alt="" class="detach-icon" />
                    <span class="button-text">Detach</span>
                  </span>
                </el-button>
              </el-col>
            </div>
          </div>
        </el-col>

        <!-- CONFIRM DELETION VIEW -->
        <div v-show="isShowIncomplete" class="incomplete-validation-confirm-box">
          <el-row :gutter="10" class="settings-players-assistance-row-trackmap">
            <p class="text-white text-center">You are about to remove this round from the stats. This action cannot be
              undone. Please click confirm to proceed.</p>
          </el-row>
          <el-row>
            <div class="players-values-confirm">
              <el-button type="info" class="remove-player-highlighted-exit"
                @click="isShowIncomplete = !isShowIncomplete">Cancel</el-button>
              <el-button type="danger" @click="markRoundIncomplete()" class="edit-player-changes">
                <img src="~@/assests/icons/delete-icon.png" alt="" />
                Confirm
              </el-button>
            </div>
          </el-row>
        </div>

        <!-- CONFIRM DETACH VIEW -->
        <div v-if="isShowDetach" class="incomplete-validation-confirm-box">
          <el-row :gutter="10" class="settings-players-assistance-row-trackmap">
            <p class="text-white text-center">Are you sure you want to consider each of these rounds as primary?</p>
          </el-row>
          <el-row>
            <div class="players-values-confirm">
              <el-button type="info" class="remove-player-highlighted-exit"
                @click="isShowDetach = !isShowDetach">Cancel</el-button>
              <el-button type="danger" class="edit-player-changes" @click="detachRounds">
                Yes
              </el-button>
            </div>
          </el-row>
        </div>
        <!-- END CONFIRM DELETION -->


        <!-- END DETACH CONFIRM VIEW -->
      </el-row>
    </div>
    <!-- View Round Widget Ends -->
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import PaceWheel from '../../charts/trackmapPaceWheel.vue'

export default {
  props: {
    tagSidbarHeaderData: {
      type: Object,
      default: null,
    },
  },
  computed: {
    ...mapGetters('trackMap', ['getIsSecondary', 'getIsTertiary']),
    getTagSideBarHeader() {
      return this.tagSidbarHeaderData
    },
    isTag() {
      return this.$store.getters['trackMap/getTrackmapSwitch']
    },
    isSecondary() {
      return this.getIsSecondary
    },
    isTertiary() {
      return this.getIsTertiary
    },
    paceColor() {
      return this.getTagSideBarHeader ? (this.getTagSideBarHeader.pace ? this.getTagSideBarHeader.pace.color : '') : ''
    },
    paceText() {
      return this.getTagSideBarHeader ? (this.getTagSideBarHeader.pace ? this.getTagSideBarHeader.pace.text : '') : ''
    },
    isProblem() {
      return this.getPlayerData ? (this.getPlayerData.isProblem == true ? 'Pace Disruptor' : '  ') : ' '
    },
    primaryTag() {
      let tag = []
      if (this.getTagSideBarHeader) {
        tag = this.getTagSideBarHeader.tags.filter((item) => {
          if (item.primary == true) {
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
          if (item.isSecondary == true && item.isTertiary == false) {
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
          if (item.isTertiary == true) {
            this.isCartTertiary = item.isCart
            this.tertiaryColor = item.color
            this.isAppTertiary = item.isApp
            return item
          }
        })
      }
      return tag?.[0] ? tag[0]?.tag : 'NA'
    },
    getRoundId() {
      return this.$route.params.id ? this.$route.params.id : ''
    },
  },
  mounted() { },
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
      isButtonDisabled: false,
      shareMails: [],
      shareInfoCounter: 1,
      isSendDisabled: true
    }
  },
  methods: {
    ...mapActions('tagSideBar', ['store']),
    confirmDetach() {
      this.isShowDetach = true;
    },
    async detachRounds() {
      const tag = this.tagSidbarHeaderData.tags.find((tag) => tag.primary === true);
      const response = await this.$store.dispatch('tagSideBar/detachRounds', tag.roundId);

      if (response.data?.message) {
        this.$vToastify.success(response.data.message);
        this.isShowDetach = false;
        window.location.reload();
      }
      else {
        this.$vToastify.error('Failed to detach rounds');
      }
    },
    //----------------------MARK ROUND INCOMPLETE---------------------
    async markRoundIncomplete() {
      this.isShowIncomplete = !this.isShowIncomplete
      const payload = {
        url: `/trackmap/postMarkRoundIncomplete/${this.getRoundId}`,
      }
      const response = await this.store(payload)
    },
    //----------------------ADD DATA TO SHARE THE ROUNDINFO TO MAIL---------------------
    addToShareMails() {
      if (this.shareMails[this.shareInfoCounter]) {
        this.shareInfoCounter++
      }
    },
    deleteToShareMails(item, index) {
      this.shareMails.splice(item, 1)
      this.shareInfoCounter--
      // console.log("index", index)
    },
    //----------------------CLOSE SHARE ROUND-------------------------
    closeShareRound() {
      this.shareInfoCounter = 1
      this.shareMails = []
    },
    //----------------------SWITCH TAGS FOR LINES---------------------
    async switchStatus(data) {
      await this.$store.dispatch('trackMap/setSwitchStatus', data)
    },
    //--------------------DISPLAY MAIL AT EACH INDEX------------------
    displayMail(index) {
      return this.shareMails[index]
    },
    //---------------------SHARE ROUND INFO---------------------------
    async sendInfo() {
      const emails = [];
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let isEmailValid = true;
      // let mails = ''
      let i = 1
      for (i; i <= this.shareInfoCounter; i++) {
        if (!emailRegex.test(this.shareMails[i])) {
          isEmailValid = false;
          break;
        }
        emails.push(this.shareMails[i]);
      }
      if (!isEmailValid) {
        this.$vToastify.error('Please enter valid email addresses.');
        return;
      }
      const urlString = window.location.href;
      const url = new URL(urlString);
      const currentUrl = url.href;
      const protocol = url.protocol;
      const host = url.host;
      const payload = {
        url: `/trackmap/postShareRoundInfo`,
        roundId: this.getRoundId,
        emails: emails,
        domain: protocol + '//' + host,
      }
      const response = await this.$store.dispatch('trackMap/shareRoundInfo', payload)

      if (response?.message?.toLowerCase().includes('success')) {
        this.$vToastify.success('Round info shared')
        this.isShowShare = false
      } else {
        this.$vToastify.error('Failed to share round info')
      }
      this.closeShareRound()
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

.switch-button-tee-trackmap-on {
  position: relative !important;
  top: 3px !important;
  font-size: 10px !important;
  font-weight: 100;
  right: 10px;
}

.switch-button-tee-trackmap-off {
  position: relative !important;
  top: 3px !important;
  font-size: 10px !important;
  font-weight: 100;
  left: 10px;
}

.detach-icon {
  width: 15px;
}
</style>
