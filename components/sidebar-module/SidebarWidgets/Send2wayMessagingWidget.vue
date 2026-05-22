<template>
  <div class="device-information-widget adjust-sized-widget" @dragover.stop>
    <!-- Highlighted 2Way Messaging Widget (Hidden by default) -->
    <template v-if="seen == false">
      <div class="highlighted-2Way-message-widget" id="hide"></div>
    </template>

    <div class="sidebar-module-main bar-main pl-0">
      <!-- Section Header: 2Way Messaging Title -->
      <div class="players-round-left" v-show="EnabeSendMessageBlock == false">
        <p>2Way Messaging</p>
      </div>
      <div class="players-round-left" v-show="EnabeSendMessageBlock == true">
        <p></p>
      </div>

      <!-- Messages Container -->
      <div class="messages-container">
        <template v-if="true">
          <!-- Display Messages Block -->
          <div v-if="EnabeSendMessageBlock == false">
            <div class="messages-box" ref="messageBox">
              <!-- Check if a device is selected -->
              <template v-if="selectedDevice != null">
                <!-- Render messages -->
                <template v-for="message in messages">
                  <!-- Outgoing Message -->
                  <div v-if="message.type == 'outgoing'" class="message-received" :key="message.index">
                    <div class="message">
                      <!-- Message Content -->
                      <p class="text-white">{{ message.message }}</p>
                      <!-- Message Date -->
                      <div class="date-style" v-if="message.date">{{ message.date }}</div>
                      <br />
                      <!-- Message Status (Acknowledged or Delivered) -->
                      <div :class="{ 'set-alignment': (message.status == 'acknowledged' || message.status == 'delivered') }">
                        <div v-if="message.status == 'acknowledged'" class="message-acknowledged">
                          <img src="@/assests/icons/tick.png" />
                        </div>
                        <div v-else-if="message.status == 'delivered'" class="message-acknowledged pr-4">
                          <img src="../../../assests/icons/GreyDot.svg" style="width: 11px;" />
                        </div>
                        <!-- Message Time -->
                        <p class="time-style" :class="{ 'set-alignment': (message.status == 'acknowledged' || message.status == 'delivered') }">
                          {{ message.time }}
                        </p>
                      </div>
                    </div>
                  </div>

                  <!-- Incoming Message -->
                  <div v-if="message.type == 'incoming'" class="message-sent" :key="message.index">
                    <div class="sent-message">
                      <!-- Message Content -->
                      <p class="text-white">{{ message.message }}</p>
                      <!-- Message Time -->
                      <p class="time-style">{{ message.time }}</p>
                    </div>
                  </div>
                </template>
              </template>
            </div>
          </div>

          <!-- Send Message Block -->
          <div v-if="EnabeSendMessageBlock == true">
            <!-- Header with Sound Control -->
            <el-row class="pb-0">
              <el-col :xs="10" :sm="12" :md="10" :lg="10" :xl="10">
                <p class="text-style pt-2">2Way Messaging</p>
              </el-col>
              <el-col :xs="14" :sm="12" :md="14" :lg="14" :xl="14" class="sound-box">
                <div class="sound-switch">
                  <!-- Sound Icon -->
                  <img src="~@/assests/icons/sound.png" class="ms-2 me-1" />
                  <p class="soundbox-text mt-3">Sound On</p>
                  <!-- Sound On/Off Toggle -->
                  <label class="switch">
                    <input id="checkbox" type="checkbox" :checked="sendMessage.sound" @change="sendMessage.sound = !sendMessage.sound" />
                    <span class="slider round text-center sound-slider">
                      <span v-if="sendMessage.sound" class="switch-button-tee-on">On</span>
                      <span v-if="!sendMessage.sound" class="switch-button-tee-off">Off</span>
                    </span>
                  </label>
                </div>
              </el-col>
            </el-row>

            <!-- Dropdown for Message Options -->
            <el-row class="interaction-row pb-2">
              <el-col :xs="18" :sm="18" :md="18" :lg="18" :xl="18">
                <div>
                  <el-select v-model="sendMessage.image" placeholder="" ref="role-input">
                    <template v-slot:prefix>
                      <img src="../../../assests/icons/selectbox-icon.png" alt="Icon" class="selectbox-icon" />
                    </template>
                    <el-option v-for="item in options" :value="item.value" :key="item.index">
                      {{ item.text }}
                    </el-option>
                  </el-select>
                </div>
              </el-col>
            </el-row>

            <!-- Input for Typing Message -->
            <el-row class="interaction-row pb-0">
              <el-col :xs="20" :sm="20" :md="20" :lg="20" :xl="20" class="select-box">
                <el-input v-model="sendMessage.message" :autosize="{ minRows: 3, maxRows: 3 }" type="textarea" placeholder="Start typing..." />
              </el-col>
              <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1"></el-col>
            </el-row>
          </div>
        </template>
      </div>

      <!-- Send Message Button -->
      <div>
        <hr class="send-messages-line mt-2 mb-1" />
        <div v-if="EnabeSendMessageBlock == true">
          <div class="d-flex justify-content-between align-items-center goal-counter-buttons ps-4 mt-3">
            <span class="me-4 inbox-text-sty" @click="openChat()">Inbox</span>
            <el-button @click="createMessage()" class="non-active-compose-btn-style" :loading="spinnerLoader" :disabled="isSaving" :class="{ composeBtnSty: sendMessage.message !== '' }">
              <div class="d-flex">
                <div class="adjust-btn-text-sty">
                  <img v-if="sendMessage.message !== ''" src="@/assests/icons/mail.svg" class="active-btn-img adjust-btn-text-sty" />
                  <img v-else src="@/assests/icons/inactive-btn.png" class="inactive-btn-img adjust-btn-text-sty" />
                </div>
                <div class="adjust-btn-text-sty">Send Message</div>
              </div>
            </el-button>
          </div>
        </div>

        <!-- Compose Message Button -->
        <div v-if="EnabeSendMessageBlock == false" class="d-flex justify-content-end align-items-center goal-counter-buttons mt-2 mb-2">
          <el-button @click="composeMessage()" class="composeBtnSty" :loading="spinnerLoader" :disabled="isSaving">
            <div class="d-flex">
              <div class="adjust-btn-text-sty">
                <img :src="require('@/assests/icons/EditIcon.svg')" alt="Save Icon" class="save-icon" />
              </div>
              <div class="adjust-btn-text-sty">Compose Message</div>
            </div>
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { cloneDeep } from "lodash-es";
import { mapMutations, mapGetters } from "vuex";
import { checkVisibility } from '@/utils/helpers'
import "../../../assests/css/sidebar-module.css";
import "@/assests/css/2way-messages.css";
export default {
  watch: {
    selectedDevice: {
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal) {
          if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
          }
          this.startPolling();
        }
      },
    },
    activetab: {
      immediate: true,
      async handler(newVal, oldVal) {
        if (newVal == "broadcast") {
          await this.getAllTags();
        }
      },
    },
    getisAllSelected: {
      handler(newVal, oldVal) {
        if (newVal == true) {
          this.isSelectAll = true;
          this.selectAll();
        } else {
          this.isSelectAll = false;
          this.selectAll();
        }
      },
    },
    getSelectedTags: {
      handler(newVal, oldVal) {
        this.deviceSelectedFromTable(newVal, oldVal);
      },
    },
    send2WayToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, '2Way Messaging')
      },
    },
  },
  props: {
    selectedDevice: {
      type: Object,
      default: null,
    },
    activetab: {
      type: String,
      default: "individual",
    },
    allSelected: {
      type: Boolean,
      default: false,
    },
    send2WayToggle: {
      type: Boolean,
      default: true,
    },
  },
  // props: ["selectedDevice", "activetab", "allSelected"],
  mounted() {
    this.seen = checkVisibility(this.getWidgetOrder, '2Way Messaging')
  },
  computed: {
    ...mapGetters("twowaymessages", ["getisAllSelected", "getSelectedTags"]),
    ...mapGetters('tagSideBar', ['getWidgetOrder']),
  },
  data() {
    return {
      EnabeSendMessageBlock: false,
      pollingInterval: null,
      pollingDelay: 30000, // Delay in milliseconds (30 seconds)
      allTags: "",
      messages: [],
      isSelectAll: false,
      activeTags: "carts",
      selectedTags: [],
      selectedCarts: [],
      selectedWalkers: [],
      activedevicestab: 2,
      broadcast: false,
      selectedDevice: false,
      sendMessage: {
        message: "",
        image: "General Message",
        sound: true,
        devices: [],
      },
      sound: true,
      seen: true,
      options: [
        //   { value: null, text: 'Select' },
        { value: "Pace Warning", text: "Pace Warning" },
        { value: "Weather Alert", text: "Weather Alert" },
        { value: "Safety Alert", text: "Safety Alert" },
        { value: "General Message", text: "General Message", selected: true },
      ],
    };
  },
  beforeDestroy() {
    this.stopPolling();
  },
  methods: {
    ...mapMutations("twowaymessages", [
      "commitIsAllSelected",
      "commitSelectedTags",
    ]),
    openChat() {
      this.EnabeSendMessageBlock = false;
      this.getDeviceMessages();
    },
    composeMessage() {
      this.EnabeSendMessageBlock = true;
    },

    // Update the Message Chat and Polling
    startPolling() {
      this.getDeviceMessages(); // Fetch data immediately
      this.pollingInterval = setInterval(
        this.getDeviceMessages,
        this.pollingDelay
      );
    },
    stopPolling() {
      if (this.pollingInterval) {
        clearInterval(this.pollingInterval);
        this.pollingInterval = null;
      }
    },
    //------------------MESSAGES---------------
    async getDeviceMessages() {
      const url =
        `${this.$auth.$storage.getLocalStorage("baseUrl")}/messaging/devices/` +
        this.selectedDevice.deviceId + "/messages";
      try {
        const response = await this.$axios.$get(url);
        this.messages = response.data;
      } catch (error) {
        if (error.response && error.response.status === 404) {
          this.messages = [];
        }
      }
      const messageBox = this.$refs.messageBox;
      if (messageBox) {
        this.$nextTick(() => {
          messageBox.scrollTop = messageBox.scrollHeight;
        });
      }
    },

    //------------------SEND MESSAGE---------------
    async createMessage() {
      if (this.sendMessage.message == "") return;
      if (this.selectedDevice) {
        this.sendMessage.devices = [this.selectedDevice.deviceId];
      } else if (this.activetab == "broadcast") {
        await this.braodcastMessage();
        return;
      }
      const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/messaging`;
      try {
        const response = await this.$axios.$post(url, this.sendMessage);
        this.$vToastify.success("2Way Message Sent");
        this.sendMessage.message = "";
        this.getDeviceMessages();
        this.openChat();
      } catch (error) { }
    },

    //-----------------BROADCAST MESSAGE---------------
    async braodcastMessage() {
      if (this.getSelectedTags.length > 0) {
        this.getSelectedTags.filter((item) => {
          this.sendMessage.devices.push(item.id);
        });
      } else {
        this.allTags.filter((item) => {
          this.sendMessage.devices.push(item.id);
        });
      }
      const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/messaging`;
      try {
        const response = await this.$axios.$post(url, this.sendMessage);
        this.$vToastify.success("2Way Message Sent");
        this.sendMessage.message = "";
        this.$emit("RedirectToIndividual");
      } catch (error) { }
    },

    //----------------CLEAR SELECTED DEVICES---------------
    clearAll() {
      this.selectedTags = [];
      this.isSelectAll = false;
      this.selectAll();
      this.$emit("clearAll");
    },

    //----------------SELECT ALL DEVICES---------------
    async selectAll() {
      if (!this.allTags) return;
      if (this.isSelectAll) {
        this.selectedTags = cloneDeep(this.allTags);
        await this.commitIsAllSelected(true);
      } else {
        this.selectedTags = [];
        await this.commitIsAllSelected(false);
      }
    },

    //----------------GET ALL TAGS---------------
    async getAllTags() {
      this.selectedTags = [];
      this.isSelectAll = false;
      const url = `${this.$auth.$storage.getLocalStorage(
        "baseUrl"
      )}/teetime/allTags`;
      const body = {};
      try {
        const response = await this.$axios.$post(url, body);
        this.allTags = response;
      } catch (error) { }
    },

    //---------------SELECTED DEVICES FROM TABLE------------
    deviceSelectedFromTable(newVal, oldVal) {
      this.selectedTags = this.selectedTags.filter((selectedItem) => {
        return newVal.some((newItem) => newItem.id === selectedItem.id);
      });
      // Add items from newVal that are not already in selectedTags
      newVal.forEach((newItem) => {
        if (
          !this.selectedTags.some(
            (selectedItem) => selectedItem.id === newItem.id
          )
        ) {
          this.selectedTags.push(newItem);
        }
      });
    },

    //---------------CHECK IF DEVICE SELECTED------------
    isSelected(itemId) {
      return this.selectedTags.some((item) => item.id === itemId);
    },

    //--------------SELECT/UNSELECT DEVICE-------------
    selectDevice(device) {
      const index = this.selectedTags.findIndex(
        (item) => item.id === device.id
      );
      if (index === -1) {
        this.selectedTags.push(device);
      } else {
        this.selectedTags.splice(index, 1);
      }
      this.commitSelectedTags(cloneDeep(this.selectedTags));
    },
  },
};
</script>
<style scoped>
.sidebar-module-main-message {
  height: auto !important;
  border-radius: 10px;
  margin: 0px !important;
  position: relative;
  z-index: 2;
}

.set-alignment {
  margin-right: 9px;
}

.date-style {
  font-size: 11px;
  float: right;
  color: white;
}

.time-style {
  font-size: 11px;
  float: right;
  color: white;
  margin-bottom: 0px;
}

.adjust-sized-widget {
  height: 100% !important;
  border-radius: 10px;
  margin: 0 !important;
  position: relative;
  z-index: 2;
}

.sent-message {
  width: 90% !important;
}

.messages-box {
  width: 95% !important;
  height: 30vh !important;
}

.messages-container {
  width: 100% !important;
  height: 30vh !important;
  margin-left: 0px !important;
}

.text-style {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  color: #ffffff;
  padding-left: 3px;
}

.device-information-widget {
  /* padding:
  14px !important; */
  height: 48vh !important;
}

.adjust-btn-text-sty {
  margin-left: 3px;
  margin-right: 3px;
}

.non-active-compose-btn-style {
  background: #373737;
  color: #adadad;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px;
}

.composeBtnSty {
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px;
  color: #fff;
}

@media (min-width: 1400px) and (max-width: 2560px) {
  .messages-container {
    height: 30vh;
  }

}

@media (min-width: 320px) and (max-width: 1400px) {
  .messages-container {
    height: 30vh !important;
  }

  .device-information-widget {
    height: 100% !important;
  }
}

.message {
  padding-left: 16px !important;
  width: 85% !important;
  padding: 13px 12px 8px 13px !important;
}

.messages-box {
  width: 83%;
}

.messages-container {
  margin-top: 0px !important;
}

::v-deep .el-select__caret {
  margin-top: 5px !important;
}

.selectbox-icon {
  margin-top: 16px;
}

::v-deep .el-textarea__inner {
  min-height: 90px !important;
  height: 90px !important;
}

.sound-switch {
  background-color: #222222;
  height: 34px !important;
  margin-bottom: 8px !important;
  float: right;
  padding-left: 16px !important;
}

@media (min-width: 1400px) and (max-width: 2175px) {
  ::v-deep .el-textarea__inner {
    min-height: 70px !important;
    height: 70px !important;
  }

  .send-btn {
    width: 7rem;
    padding: 0.7rem;
  }

  .send-btn img {
    margin-bottom: 5px;
  }
}

@media (min-width: 992px) and (max-width: 1175px) {

  .custom-select {
    width: 95% !important;
  }

  .send-btn {
    width: 4.5rem;
  }

  ::v-deep .el-input__inner {
    height: 34px;
    width: 8.5rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }
}

@media (min-width: 1861px) and (max-width: 1980px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 16.5rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }
}

@media (min-width: 1746px) and (max-width: 1860px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 15.5rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }

}

@media (min-width: 1655px) and (max-width: 1745px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 14rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }

}

@media (min-width: 1540px) and (max-width: 1654px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 13rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }

}

@media (min-width: 1440px) and (max-width: 1539px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 12.2rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }

}

@media (min-width: 1340px) and (max-width: 1439px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 11.4rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }

}

@media (min-width: 1240px) and (max-width: 1339px) {
  ::v-deep .el-input__inner {
    height: 34px;
    width: 10.4rem !important;
    margin-top: 10px;
    background-color: #3f3e3e !important;
  }

}

::v-deep .el-input__inner {
  height: 34px;
  width: 10rem;
  margin-top: 10px;
  background-color: #3f3e3e !important;
}

.select-area {
  color: white !important;
}

.selected-cart,
.selected-walker {
  background-color: #89bf40 !important;
}

.custom-checkbox {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 19px;
  height: 19px;
  background-color: transparent;
  border: 2px solid #4a4a4a;
  border-radius: 5px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  position: relative;
}

.custom-checkbox:checked {
  background-color: #89bf40;
}

.custom-checkbox:checked {
  border-color: #89bf40;
}

.custom-checkbox:checked::before {
  /* content: '✔'; */
  content: "\2713";
  color: white;
  font-size: 16px;
  line-height: 1;
  text-align: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.custom-checkbox:hover {
  border-color: #4a4a4a;
}

.custom-checkbox:disabled {
  background-color: #ddd;
  border-color: #ccc;
  cursor: not-allowed;
}

.tags-header-content label {
  color: white;
  font-size: 12px;
  margin-right: 4px;
}

.tags-header-content {
  display: flex;
  justify-content: space-between;
  padding-right: 20px !important;
}

.tags-title {
  color: white;
  font-size: 12px;
  margin-bottom: 2px;
}

.tags-section {
  overflow-x: hidden !important;
}

.tags-container {
  height: 50vh;
  padding: 10px;
}

.tabcontent {
  /* min-height: 49vh; */
  padding-top: 10px;
  padding-bottom: 10px;
  padding-right: 4px;
  background-color: #3f3e3e !important;
  border-radius: 5px;
}

.inbox-text-sty {
  color: #89bf40 !important;
  cursor: pointer;

}

.clear-btn {
  font-size: 14px;
  color: #89bf40;
  margin-top: 5px;
  float: right;
  cursor: pointer;
}

.cart {
  background: #6d6d6d;
  padding: 3px 0px 0px 0px;
  text-align: center;
  width: 40px;
  height: 40px;
  border: 1px solid;
  margin: 3px;
  font-family: "Barlow Condensed" !important;
  cursor: pointer;
}

.cart h2 {
  font-size: 1.6rem;
  font-weight: 500 !important;
}

.walker h2 {
  font-size: 1.6rem;
  font-weight: 500 !important;
}

.walker {
  background: #6d6d6d;
  padding: 3px 0px 0px 0px;
  text-align: center;
  width: 40px;
  height: 40px;
  border: 1px solid;
  margin: 3px;
  border-radius: 100%;
  cursor: pointer;
  font-family: "Barlow Condensed" !important;
}

::v-deep .el-textarea__inner {
  resize: none !important;
  background: #3f3e3e;
  color: white;
  border: none;
  border-radius: 9px !important;
  font-size: 13px;
}

::v-deep .el-textarea__inner:focus {
  border: 1px solid #89bf40;
}

.custom-select {
  width: 10rem !important;
  height: 34px !important;
  background-color: #353535 !important;
  font-size: 11px !important;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.sound-slider {
  margin-top: 13.5px;
}

.switch {
  position: relative;
  display: inline-block;
  width: 30px;
  right: 0px;
  height: 20px;
  color: #ffff;
  margin-left: 0px !important;
  margin-bottom: 28px;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on,
.switch-button-tee-off {
  position: relative !important;
  font-size: 10px !important;
  font-style: normal !important;
  font-weight: 400 !important;
  padding: 3px !important;
}

.switch-button-tee-on {
  margin-left: -13px !important;
}

.switch-button-tee-off {
  margin-right: -13px !important;
}

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(23px) !important;
  -ms-transform: translateX(23px) !important;
  transform: translateX(23px) !important;
}

.switch .slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: -3.5px;
  bottom: 0.3px;
  background-color: #fff;
  transition: 0.4s;
  margin-bottom: 2px;
}

.switch .slider.round {
  border-radius: 34px;
  width: 35px !important;
  height: 20px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

::-webkit-scrollbar {
  width: 8px !important;
  /* Increase the width here */
}
</style>
