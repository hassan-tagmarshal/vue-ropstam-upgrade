<template>
  <div class="data-management-main mb-5">
    <div class="user-info-border">
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="grid-content bg-purple mentainance--main p-3">
            <div class="mentainance-label">
              <p class="m-0">Maintenance</p>
              <label class="switch me-3">
                <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="maintenance"
                  @change="toggleSettings('maintenance', maintenance)" />
                <span class="slider round text-center">
                  <span class="switch-button-tee-on">On</span>
                  <span class="switch-button-tee-off">Off</span>
                </span>
              </label>
            </div>
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="grid-content bg-purple mentainance--main mt-3 p-3 disable-events">
            <div class="disclaimer-label">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <p class="m-0 grey-out-text">disclaimer</p>
                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="ArrayData.isActive" @change="toggleSettings('disclaimer.isActive', ArrayData.isActive)"/>
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
              </div>

              <div class="border-label pt-4">
                <div class="d-flex justify-content-between mb-3">
                  <p class="m-0 grey-out-text">Adjust Text</p>
                </div>
                <quill-editor
                  v-model="ArrayData.text"
                  :options="editorOptions"
                  placeholder="Start typing"
                />
                <!-- <el-input type="textarea" :rows="3" placeholder="Start typing" v-model="ArrayData.text"></el-input> -->
              </div>
              <div class="range-save">
                <span :class="{ 'active': isModifiedDisclaimerText }"
                  @click="isModifiedDisclaimerText ? toggleSettings('disclaimer.text', ArrayData.text) : null"
                  ref="saveButtonText"> Save</span>
              </div>
            </div>

            <div class="disclaimer-label mt-3">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <p class="m-0 grey-out-text">Data Collection</p>
                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" style="visibility: hidden" 
                    v-model="ArrayData.isDataCollectionActive" 
                    @change="toggleSettings('disclaimer.isDataCollectionActive', ArrayData.isDataCollectionActive)" />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
              </div>

              <div class="border-label pt-4">
                <div v-for="(item,index) in ArrayData.fields" :key="index">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                  <p class="m-0 grey-out-text">{{item.label}}</p>
                  <label class="switch me-3">
                    <input id="checkbox" type="checkbox" style="visibility: hidden"
                      v-model="item.required"
                      @change="toggleDataCollectionSettings(item.key, item.required)" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee-on">On</span>
                      <span class="switch-button-tee-off">Off</span>
                    </span>
                  </label>
                </div>
                </div>
              </div>

              <div class="d-flex justify-content-between align-items-center mb-3 border-label pt-4">
                <p class="m-0 grey-out-text">Compulsory Player 2 Data Input</p>
                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" style="visibility: hidden" 
                    v-model="ArrayData.isCompulsoryPlayerTwoActive" 
                    @change="toggleSettings('disclaimer.isCompulsoryPlayerTwoActive', ArrayData.isCompulsoryPlayerTwoActive)" />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
              </div>
            </div>


            <div class="disclaimer-label mt-3">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <p class="m-0 grey-out-text">Rangefinding</p>

                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="rangeFinding.isActive"
                    @change="toggleSettings('rangeFinding.isActive', rangeFinding.isActive)" />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
              </div>

              <div class="border-label pt-4">
                <div class="d-flex justify-content-between align-items-center">
                  <p class="m-0 grey-out-text">Price for Rangefinding</p>
                  <el-input class="price-label-rangefinding" type="number" placeholder="$"
                    v-model="rangeFinding.price"></el-input>
                  <!-- <span class="price-label-rangefinding"> $10.00</span> -->
                </div>
                <div class="range-save">
                  <span :class="{ 'active': isModifiedRangeFinding }"
                    @click="isModifiedRangeFinding ? toggleSettings('rangeFinding.price', rangeFinding.price) : null"
                    ref="saveButton"> Save</span>
                </div>

              </div>

            </div>


            <div class="disclaimer-label mt-3">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <p class="m-0 grey-out-text">Music</p>

                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="music.isActive"
                    @change="toggleSettings('music.isActive', music.isActive)" />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
              </div>

              <div class="border-label pt-4">
                <div class="d-flex justify-content-between align-items-center">
                  <p class="m-0 grey-out-text">Price for Music</p>
                  <el-input class="price-label-rangefinding" type="number" placeholder="$"
                    v-model="music.price"></el-input>
                  <!-- <span class="price-label-rangefinding"> $10.00</span> -->
                </div>
                <div class="range-save">
                  <span :class="{ 'active': isModifiedMusicPrice }"
                    @click="isModifiedMusicPrice ? toggleSettings('music.price', music.price) : null"
                    ref="saveButton"> Save</span>
                </div>
              </div>

            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
export default {
  components: {},
  name: "UserDetalis",
  data() {
    return {
      editorOptions: {
       theme: 'bubble',
        modules: {
          toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            ['link'],
          ]
        }
      },
      maintenance: false,
      disclaimer: { isActive: false, text: '' },
      rangeFinding: { isActive: false, price: '' },
      music: { isActive: false, price: '' },
      isApiCallInProgress: false,
      dataCollection: {
        nameRequired: false,
        phoneNumberRequired: false,
        emailRequired: false,
        zipCodeRequired: false,
      },
      ArrayData : {},
      convertedText: '',
      reportSettings: "",
      textarea: "",
      rangePrice: "",
      musicPrice: "",
      value: '',
      originalRangeFindingPrice: null,
      originalMusicPrice: null,
      originalDisclaimerText: null,
    };
  },

  computed: {
    isModifiedRangeFinding() {
      return this.originalRangeFindingPrice !== this.rangeFinding.price;
    },
    isModifiedMusicPrice() {
      return this.originalMusicPrice !== this.music.price;
    },
    isModifiedDisclaimerText() {
      return this.originalDisclaimerText !== this.ArrayData.text;
    },
  },
  mounted() {
    this.fetchManagementSetup()
  },
  methods: {
    async fetchManagementSetup() {
      try {
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/device/managementSetup`);
        this.maintenance = response.maintenance;
        if (response.disclaimer !== null) {
          this.originalDisclaimerText = response.disclaimer.text;
          this.disclaimer = response.disclaimer;
          this.ArrayData = response.disclaimer;
        }
        if (response.rangeFinding !== null) {
          this.originalRangeFindingPrice = response.rangeFinding.price;
          this.rangeFinding = response.rangeFinding
        }
        if (response.music !== null) {
          this.originalMusicPrice = response.music.price;
          this.music = response.music
        }
      } catch (error) {
        this.$vToastify.removeToast();
        this.$vToastify.error('Error fetching settings');
      }
    },
    async toggleSettings(settingName, settingValue) {
      try {
        this.$vToastify.removeToast()
        //this.isApiCallInProgress = true
        const payload = { [settingName]: settingValue };
        const response = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/device/managementSetup`, payload)
        if (settingName === 'rangeFinding.price') {
          this.originalRangeFindingPrice = settingValue;
        }
        if (settingName === 'music.price') {
          this.originalMusicPrice = settingValue;
        }
        if (settingName === 'disclaimer.text') {
          this.originalDisclaimerText = settingValue;
        }
        this.$vToastify.success('Config settings updated successfully.');
      } catch (e) {
        console.error(`Error saving ${settingName} setting:`, e.message);
        this.$vToastify.error('Error saving settings');
      } finally {
        //this.isApiCallInProgress = false
      }
    },
    async toggleDataCollectionSettings(settingName, settingValue) {
      try {
        let payload = {
          fieldsRequired: {}
        };
        if(settingName){
          payload.fieldsRequired[settingName] = settingValue;
        }

        this.$vToastify.removeToast();
        //this.isApiCallInProgress = true
        const response = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/device/management`, payload);
        this.$vToastify.success('Config settings updated successfully.');
      } catch (e) {
        console.error(`Error saving ${settingName} setting:`, e.message)
        this.$vToastify.error('Error saving settings');
      } finally {
        //this.isApiCallInProgress = false
      }
    },
    convertToParagraph() {
      this.convertedText = `${this.textarea}`
      this.editMode = true
    },
  },
};
</script>

<style>
.ql-editor {
  height: 20vh !important;
  color: #fff !important;
   overflow-y: scroll !important;

}
/* Custom scrollbar styling for Webkit browsers (Chrome, Safari) */
.ql-editor::-webkit-scrollbar {
  width: 9px; /* Width of the scrollbar */
  outline: none;
}
.ql-editor::-webkit-scrollbar-track {
  background: #f1f1f1; /* Track background */
}

</style>
<style scoped>
.disable-events {
  /* pointer-events: none;
  cursor: not-allowed; */
}

.grey-out-text {
  color: rgba(255, 255, 255, 0.50) !important;
}

::v-deep .price-label-rangefinding .el-input__inner::-webkit-outer-spin-button,
::v-deep .price-label-rangefinding .el-input__inner::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.range-save .active {
  cursor: pointer;
  color: #74BF40;
}

.range-save {
  display: flex;
  justify-content: flex-end;
  color: #6D6D6D;
  padding-top: 10px;
  padding-right: 15px;
}

.data-management-main .mentainance--main {
  border-radius: 10px;
  background: #222;
}

.mentainance-label {
  border-radius: 10px;
  background: #353535;
  justify-content: space-between;
  display: flex;
  padding: 15px;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.15);
}

.mentainance-label>p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
}

.convert-textarea-disclaimer {
  border-radius: 4px;
  background: #3F3E3E;
  color: rgba(255, 255, 255, 0.50);
  padding: 10px;
  height: 70px;
  overflow: auto;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.convert-textarea-disclaimer::-webkit-scrollbar {
  width: 4px !important;
}

.border-label {
  border-top: 0.5px solid #6d6d6d !important;
}

::v-deep .disclaimer-label .el-input__inner {
  border-radius: 4px !important;
  background: #3F3E3E !important;
}

.price-label-rangefinding {
  border-radius: 4px;
  background: #3f3e3e;
  padding: 2px 50px 2px 10px;
  color: #fff;
  width: 207px;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.save-label-disclaimer {
  color: #89bf40;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  cursor: pointer;
  padding-right: 15px;
}


.disclaimer-label .disabled {
  color: #6D6D6D;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  cursor: pointer;
  padding-right: 15px;
  background: unset !important;
}

.disclaimer-label {
  border-radius: 10px;
  background: #353535;
  padding: 15px;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.15);
}

.disclaimer-label p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
}


::v-deep .disclaimer-label .el-textarea__inner {
  border-radius: 4px;
  background: #3F3E3E;
  border: none;
  color: rgba(255, 255, 255, 0.50);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  /* height: 25px; */
  margin-top: 0px !important;
  margin-bottom: 0px !important;
  color: #ffff;
}

::v-deep .swith-dialog {
  padding-bottom: 10px !important;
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

.switch-button-tee-on {
  top: -1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: -25px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 50px;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}
</style>
