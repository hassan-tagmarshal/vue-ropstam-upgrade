<template>
  <div v-if="editDialogVisible">
    <!-- Edit GoalTime Dialog Box Start -->
    <el-dialog :visible.sync="editDialogVisible" @close="closeDialog()" width="85%" class="add-edit-dialog">
      <!-- Custom header slot -->
      <template v-slot:title>
        <div class="pt-0 pb-3">
          <el-row>
            <div class="custom-dialog-header mb-2">
              <div class="left-content">
                <div class="edit-advertisement-title my-2">
                  ADD ADVERTISEMENT
                </div>
                <div class="edit-advertisement-sub-title my-2">
                  {{ editTitleText }}
                </div>
              </div>
            </div>
            <el-divider class="pt-0 mt-0 pb-0 mb-0"></el-divider>
          </el-row>
        </div>
      </template>
      <div class="goal-info-border">
        <el-row class="align-conditions flex-condition-setting">
          <el-col :xs="24" :sm="24" :md="12" :lg="16" :xl="8" class="">
            <div class="">
              <div class="text-title-style mb-2">Name</div>
              <div class="input-width">
                <el-input type="text" placeholder="Please give your advertisement a name" v-model="titleName"
                  class="input-field-style" suffix-icon="el-icon-edit"></el-input>
              </div>
            </div>

            <!-- <div class="goal-module-main bar-main">
              <div class="players-name-left">
                <p>Name</p>
              </div>
              <el-input type="text" placeholder="Enter name" v-model="titleName" class="input-field"   suffix-icon="el-icon-date"></el-input>
            </div> -->
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="16">
            <div class="float-right">
              <div class="text-title-style d-flex justify-content-end">
                When ad gets triggered on device
              </div>
              <div class="d-flex justify-content-end mt-2">
                <div class="sound-on-off-style">{{ titleSound }}</div>
                <div class="ml-5" @click="ChangeSoundStatus(titleSound)">
                  <img :src="imageSrc" />
                </div>
              </div>
            </div>
          </el-col>
          <!-- Goal Time Counter Ends-->
        </el-row>
        <el-divider class="mb-3"></el-divider>
        <el-row>
          <el-col :xs="24" :sm="24" :md="24" :lg="16" :xl="16">
            <div class="advertisement-main-heading mb-2">
              Advertisement Settings
            </div>
            <div class="d-flex mt-3">
              <div class="me-3 set-width">
                <div class="label-text-style mb-1">Advert type</div>
                <el-select v-model="AdvertTypeValue" placeholder="Select" class="select-dropdown-style Advert-type-style w-100">
                  <template slot="prefix">
                    <img v-if="this.AdvertTypeValue == 'text'" :src="textEdit" class="img-icon" />
                    <i v-else class="el-icon-picture img-icon"></i>
                    <!-- Icon on the left side -->
                  </template>
                  <el-option 
                    v-for="item in AdvertTypeOption" 
                    :key="item.value" 
                    :label="item.label" 
                    :value="item.value"
                    :disabled="item.disabled || (item.value === 'banner' && isBannerExist)" 
                    :title="item.value === 'banner' && isBannerExist 
                        ? 'A banner advert already exists. Please edit the existing banner advert to change its settings.' : ''">
                  </el-option>
                </el-select>
              </div>
              <div class="me-3 set-width">
                <div class="label-text-style mb-2">Device type</div>
                <el-select v-model="DeviceTypeValue" placeholder="Please Select Type"
                  class="select-dropdown-style w-100">
                  <template slot="prefix">
                    <!-- <i class="el-icon-picture img-icon"></i> -->
                    <img :src="deviceLocationSvg" class="img-icon" />
                    <!-- Icon on the left side -->
                  </template>
                  <template slot="append">
                    <i class="el-icon-arrow-down"></i>
                    <!-- Icon on the right side -->
                  </template>
                  <el-option v-for="item in DeviceTypeOption" :key="item.value" :label="item.label" :value="item.value" :disabled="item.disabled">
                  </el-option>
                </el-select>
              </div>
              <div class="set-width" v-if="this.AdvertTypeValue != 'banner'">
                <div class="label-text-style mb-2">Location</div>
                <el-select placeholder="Select Locations" class="select-dropdown-style w-100" multiple>
                  <template slot="prefix">
                    <!-- <i class="el-icon-picture img-icon"></i> -->
                    <img :src="locationSvg" class="img-icon" />
                    <!-- Icon on the left side -->
                  </template>

                  <template slot="append">
                    <i class="el-icon-arrow-down"></i>
                    <!-- Icon on the right side -->
                  </template>

                  <el-option v-for="item in LocationOption" :key="item.name" :value="item.name"
                    class="option-menu-style">
                    <template :v-slot="label">
                      <div class="d-flex justify-content-between">
                        <div>
                          {{ showLocationOptions(item.name) }}
                        </div>
                        <div class="" @click="showSelectSection(item)">
                          <input type="checkbox" class="checkbox-style" />
                        </div>
                      </div>
                    </template>
                  </el-option>
                </el-select>
              </div>
            </div>
          </el-col>

          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <div class="ms-3" v-if="this.AdvertTypeValue != 'video'">
              <div class="advertisement-main-heading mb-2">
                Display Settings
              </div>
              <div class="sub-display-style mb-2">Duration:</div>
              <div class="range-div-style">
                <div class="ms-1 pb-2">
                  <div class="d-flex mt-2">
                    <div class="">
                      <img :src="ClockIcon" />
                    </div>
                    <div class="range-head-text-style">
                      {{ displayIntervalHeading }}
                    </div>
                  </div>
                  <div class="d-flex ms-1">
                    <div class="block w-50">
                      <el-slider v-model="computedSliderValue" max="120" :show-tooltip="false"></el-slider>
                    </div>
                    <div>
                      <div class="input-style-range">
                        <el-input type="number" placeholder="" v-model="computedSliderValue"></el-input>
                      </div>
                    </div>
                    <div>
                      <div class="range-text-style">Seconds</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-divider class="mb-3"></el-divider>

        <el-row>
          <el-col :xs="24" :sm="24" :md="24" :lg="16" :xl="16">
            <div class="overflow-auto">
              <el-row class="active-time-days">
                <div class="time-day-head">
                  <p>Active Time / Days</p>
                </div>

                <div>
                  <div class="time-days-row">
                    <div class="time-on mt-1 switch-align-goal">Time On</div>
                    <div class="days-on mt-1 w-100 d-flex justify-content-between">
                      <div>Days On</div>

                      <div class="always-on">
                        Always On
                        <el-switch v-model="alwaysOn" class="swith-dialog" active-color="#89BF40"
                          inactive-color="#4A4A4A">
                        </el-switch>
                      </div>
                    </div>
                  </div>
                </div>
                <el-row v-if="!hideNewRow" class="time-days-row-table">
                  <el-col @click.native="toggleBorder(index, 0)"
                    :class="{ bordered: selectedTimePicker === index + '0' }" :xs="4" :sm="3" :md="3" :lg="3" :xl="3"
                    class="time-on-one">
                    <div class="cs-form">
                      <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm"
                        v-model="newTimeDateRow.startTime" drop-direction="auto" hide-clear-button auto-scroll="true"
                        placeholder="23:00"></time-picker>
                    </div>
                  </el-col>
                  <span>-</span>
                  <el-col @click.native="toggleBorder(index, 1)"
                    :class="{ bordered: selectedTimePicker === index + '1' }" :xs="4" :sm="3" :md="3" :lg="3" :xl="3"
                    class="time-on-one">
                    <div class="cs-form">
                      <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm"
                        v-model="newTimeDateRow.endTime" drop-direction="auto" hide-clear-button auto-scroll="true"
                        placeholder="23:00"></time-picker>
                    </div>
                  </el-col>
                  <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
                    <img src="~@/assests/icons/add-dull.svg" @click="addGoalTime()" alt="Add" class="add-icon" />
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
                    <div class="weekdays-container">
                      <span class="weekday" :class="[
                        { selected: newTimeDateRow.days.includes(day) },
                        { selected: alwaysOn },
                      ]" v-for="day in week" :key="day" @click="selectWeekday(day)">
                        {{ dayName(day) }}
                      </span>
                    </div>
                  </el-col>
                </el-row>
                <el-row v-for="(row, index) in newGoalTime.activeTimeDays" :key="index" class="time-days-row-table">
                  <el-col @click.native="toggleBorder(index, 0)"
                    :class="{ bordered: selectedTimePicker === index + '0' }" :xs="4" :sm="3" :md="3" :lg="3" :xl="3"
                    class="time-on-one">
                    <div class="cs-form">
                      <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm" v-model="row.startTime"
                        drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
                    </div>
                  </el-col>
                  <span>-</span>
                  <el-col @click.native="toggleBorder(index, 1)"
                    :class="{ bordered: selectedTimePicker === index + '1' }" :xs="4" :sm="3" :md="3" :lg="3" :xl="3"
                    class="time-on-one">
                    <div class="cs-form">
                      <time-picker class="custom-scroll" lazy format="HH:mm" v-model="row.endTime" drop-direction="auto"
                        hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
                    </div>
                  </el-col>
                  <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
                    <img :src="deleteSvg" @click="deleteGoalTime(index)" alt="Delete" class="add-icon" />
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
                    <div class="weekdays-container">
                      <span class="weekday" :class="{ selected: row.days.includes(day) }" v-for="day in week" :key="day"
                        @click="toggleWeekday(row, day)">
                        {{ dayName(day) }}
                      </span>
                    </div>
                  </el-col>
                </el-row>
              </el-row>
            </div>
          </el-col>
          <!-- Download Template Code Start here -->
          <div>
            <el-dialog
              :visible.sync="videoRequirementsModal"
              append-to-body
              class="template-modal-style"
            >
              <template v-slot:title>
                <div>
                  <div class="d-flex">
                    <div>
                      <img :src="photoIcon" />
                    </div>
                    <div class="template-div-head-style">Video Upload Requirements</div>
                  </div>
                </div>
              </template>
              <div>
                <div class="template-download-text-style video-requirement-modal mb-5">
                  To ensure optimal display and performance, please follow these
                  guidelines when uploading video advertisements
                  <br /><br />
                  <b>Maximum File size:</b> 25MB
                  <br />
                  <b>Accepted Format:</b> MP4 <br /><br />
                  <b>Accepted Resolutions:</b>
                  10" Video: 1600 × 2560
                  <br />
                  8" Video: 1200 × 1837
                  <br />
                  5" Video: 720 × 1440
                  <br /><br />
                  <b>Important:</b> Uploading videos outside these specifications may
                  result in display issues
                </div>
              </div>
              <div class="mt-2"></div>
            </el-dialog>

            <el-dialog :visible.sync="downlaodTemplateModal" append-to-body class="template-modal-style">
              <template v-slot:title>
                <div>
                  <div class="d-flex">
                    <div>
                      <img :src="photoIcon" />
                    </div>
                    <div class="template-div-head-style">Template</div>
                  </div>
                </div>
              </template>
              <div>
                <div class="template-download-text-style">
                  Download the desired template for the 2way device screen used
                  at your course
                </div>
                <div class="mt-3 pb-4 text-center">
                  <div>
                    <el-button plain class="template-btn-style" @click="downloadTemplate('/10inch_templates.zip')">10"
                      Template</el-button>
                  </div>
                  <div>
                    <el-button plain class="template-btn-style" @click="downloadTemplate('/08Inch_templates.zip')">8"
                      Template</el-button>
                  </div>
                  <div>
                    <el-button plain class="template-btn-style" @click="downloadTemplate('/05inch_templates.zip')">5"
                      Template</el-button>
                  </div>
                </div>
              </div>
              <div class="mt-2"></div>
            </el-dialog>

            <media-modal 
              v-if="previewFile" 
              :file-data="previewFile" 
              @close="previewFile = null" 
            />
          </div>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <div class="ms-3">
              <!-- advertisement Text Code Block start here -->
              <div v-if="this.AdvertTypeValue == 'text'">
                <div class="text-section-head-style">Text:</div>
                <div class="text-input-dev-style">
                  <div class="d-flex">
                    <div>
                      <img :src="EditIcon" />
                    </div>
                    <div class="Advertisement-text-style ms-2 pt-1">
                      Advertisement Text
                    </div>
                  </div>
                  <div class="advertisement-text-sub-style mt-3">
                    Input the text to be displayed when this advert is triggered
                  </div>
                  <div class="mt-3 text-input-style">
                    <el-input placeholder="Start Typing..." v-model="textInput" maxlength="600"></el-input>
                  </div>
                </div>
              </div>
              <!-- upload section code start here -->
              <div v-if="
                this.AdvertTypeValue == 'image' ||
                this.AdvertTypeValue == 'video' ||
                this.AdvertTypeValue == 'banner'
              ">
                <div class="text-section-head-style">
                  {{ changeHeading }}
                </div>
                
                <div class="upload-block-style">
                  <div class="mb-2 mt-2">
                    <div class="d-flex ms-1" v-if="mediafilesArray.length == 0">
                      <div>
                        <img :src="require('@/assests/img/uplaod-btn-icon.svg')" />
                      </div>
                      <div class="img-text-head">{{ changeUplaodHeading }}</div>
                    </div>
                    <div class="d-flex mt-2 ms-1" v-if="mediafilesArray.length == 0 && this.AdvertTypeValue != 'video'">
                      <div class="sub-title-text">
                        Download the template to upload image in the correct
                        size
                      </div>
                      <div>
                        <img :src="require('@/assests/img/badge-icon.svg')" />
                      </div>
                    </div>
                    <!-- Image show loop start here -->
                    <div v-if="mediafilesArray.length > 0" class="scroll-div">
                      <div v-for="(item, index) in mediafilesArray" :key="index">
                        <div class="d-flex">
                          <div class="ms-3 mt-2">
                            <video v-if="AdvertTypeValue == 'video'" :src="item.url" autoplay
                              class="adjust-upload-file-style" />
                            <img :src="item.url" class="adjust-upload-file-style" v-img v-if="
                              AdvertTypeValue == 'image' ||
                              AdvertTypeValue == 'banner'"
                              />
                          </div>

                          <div class="upload-file-text-style d-flex justify-content-center align-items-center"
                            @click="downlaodFile(item)">
                            {{ item.name }}
                          </div>
                          <div class="ms-3 d-flex justify-content-center align-items-center crossBtnStyle"
                            @click="removeIndexImage(index, item)">
                            <img :src="crossSvg" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="d-flex justify-content-between mt-4 ms-4" v-if="imageUploadBtnShow">
                    <div class="d-flex mt-2 adjust-style" style="cursor:" @click="openModal()">
                      <div class="mb-4">
                        <img :src="require('@/assests/img/download-icon.svg')" />
                      </div>
                      <div class="download-template-text-style ms-2">
                        <div style="word-break: keep-all">
                          {{
                            this.AdvertTypeValue != "video"
                              ? downloadTemplateTextFile
                              : videoUploadRequirements
                          }}
                          </div>
                      </div>
                    </div>
                    <el-upload
                      ref="uploadFileAdvertisement"
                      class="upload-demo"
                      action=""
                      :on-preview="handlePreview"
                      :on-progress="handleProgress"
                      :on-remove="handleRemove"
                      :on-success="handleSuccess"
                      multiple
                      :limit="this.AdvertTypeValue == 'image' || this.AdvertTypeValue == 'video' ? 1 : 10"
                      :accept="(this.AdvertTypeValue == 'video' ? '.mp4' : '.jpg, .jpeg, .png, .svg')"
                      :on-exceed="handleExceed"
                    >
                      <el-button class="uplaod-image-btn" size="small" type="success"> 
                        <div class="inner-upload-btn">
                          <img :src="require('@/assests/img/image-upload.svg')" alt="Save Icon" class="save-icon" />
                          <div>
                             {{ loaderProgress ? `${loaderProgress}%` : 'Add ' + (this.AdvertTypeValue == 'video' ? 'Video' : 'Image') }}
                          </div>
                        </div> 
                      </el-button>
                    </el-upload>
                  </div>
                </div>
              </div>

              <div>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                  <div class="" v-if="this.AdvertTypeValue == 'video'">
                    <div class="advertisement-main-heading mt-4">
                      Force Play Settings
                    </div>
                    <div class="sub-display-style mb-2">Duration:</div>
                    <div class="range-div-style">
                      <div class="ms-1 pb-2">
                        <div class="d-flex mt-2">
                          <div class="">
                            <img :src="ClockIcon" />
                          </div>
                          <div class="range-head-text-style">
                            Duration (seconds)
                          </div>
                        </div>
                        <div class="d-flex ms-1">
                          <div class="block w-50">
                            <el-slider v-model="computedSliderValue" max="120" :show-tooltip="false"></el-slider>
                          </div>
                          <div>
                            <div class="input-style-range">
                              <el-input type="number" placeholder="" v-model="computedSliderValue"></el-input>
                            </div>
                          </div>
                          <div>
                            <div class="range-text-style">Seconds</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </el-col>
              </div>





              <div>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" v-if="AdvertTypeValue === 'video'">
                  <div class="advertisement-main-heading mt-4"> Campaign Date Settings</div>

                  <div class="upload-block-style d-flex justify-content-between">
                    <div class="set-calender-style mb-2 mt-2">
                      <!-- Pass the `disabled` prop to the calender component -->
                      <calender :disabled="videoAlwaysOn"></calender>
                    </div>
                    <div>
                      <div class="always-on mt-3 mb-2 pt-1">
                        <div class="style-adjust-text">
                          Always On
                        </div>

                        <el-switch v-model="videoAlwaysOn" class="swith-dialog" active-color="#89BF40"
                          inactive-color="#4A4A4A">
                        </el-switch>
                      </div>
                    </div>
                  </div>
                </el-col>
              </div>


              <div v-if="this.AdvertTypeValue != 'video' && this.AdvertTypeValue != 'banner'">
                <div class="menu-div-style pt-2 pb-2">
                  <div class="d-flex justify-content-between">
                    <div class="link-image-text">Link image to F&B menu</div>
                    <div class="link-image-toogle adjust-toggle">
                      <el-switch v-model="linkImageToggleActive" class="switch-login w-100" active-text="off"
                        inactive-text="on" active-color="#89BF40" inactive-color="#3F3E3E">
                      </el-switch>
                    </div>
                  </div>
                </div>
                <div class="menu-div-style pt-2 pb-2">
                  <div class="d-flex justify-content-between">
                    <div class="link-image-text">
                      Can players exit this advert?
                    </div>
                    <div class="link-image-toogle adjust-toggle">
                      <el-switch v-model="playerToggleActive" class="switch-login" active-text="off" inactive-text="on"
                        active-color="#89BF40" inactive-color="#3F3E3E">
                      </el-switch>
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </el-col>
        </el-row>
        <el-divider class=""></el-divider>
      </div>

      <div class="buttons-div d-flex justify-content-between ms-4 me-4">
        <div class="d-flex goal-counter-buttons">
          <!-- <el-button class="goaltime-delete" @click="deleteAdvertisement()">
            <img
              :src="require('@/assests/icons/delete-select.svg')"
              alt="Save Icon"
              class="goaltime-delete-icon"
            />
            Delete
          </el-button> -->
        </div>
        <div class="d-flex justify-content-end align-items-center goal-counter-buttons">
          <span class="me-4 goaltime-cancel" @click="closeDialog()">Exit</span>
          <el-button @click="saveChanges()" class="goaltime-save" :loading="spinnerLoader" :disabled="isSaving">
            <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
            Save Advert
          </el-button>
        </div>
      </div>
    </el-dialog>
    <!-- Edit GoalTime Dialog Box End -->
  </div>
</template>
<script>
import TimePicker from "vue2-timepicker";
import "../../assests/css/sign-forms.css";
import "vue2-timepicker/dist/VueTimepicker.css";
import { cloneDeep } from "lodash-es";
import SoundOnSvg from "../../assests/img/Sound-on.svg";
import ClockIconSvg from "../../assests/img/clock-icon.svg";
import EditIcon from "../../assests/img/Frame.svg";
import photoIcon from "../../assests/img/photo-icon.svg";
import SoundOffSvg from "../../assests/img/sound-off.svg";
import crossSvg from "../../assests/img/cross-icon.svg";
import locationSvg from "../../assests/img/location-icon.svg";
import deviceLocationSvg from "../../assests/img/device-icon.svg";
import deleteIcon from "../../assests/img/delete-svg.svg";
import textEdit from "../../assests/img/text-icon.svg";
import calender from './advertisementCalender.vue'
import MediaModal from './MediaModal.vue';
import { ref } from "vue";

export default {
  props: {
    dialogTitle: String,
    visible: Boolean,
  },
  components: {
    TimePicker,
    calender,
    MediaModal
  },
  watch: {
    AdvertTypeValue: {
      handler(newValue) {
        if (newValue === 'banner') {
          this.imageUploadBtnShow = true;
        }
        // Clear media if it doesn't match the new type
        if (this.mediafilesArray.length > 0) {
          const needsClear = (
            ((newValue === 'image' || newValue === 'banner')) ||
            (newValue === 'video') ||
            (newValue === 'text')
          );
          if (needsClear) {
            this.mediafilesArray = [];
            this.$refs.uploadFileAdvertisement?.clearFiles()
            this.imageUploadBtnShow = true;
          }
        }
      }
    },

    alwaysOn: {
      handler(newValue, oldValue) {
        if (newValue == true) {
          this.selectAllDays();
          this.newTimeDateRow.startTime = "00:00";
          this.newTimeDateRow.endTime = "23:59";
        } else if (newValue == false) {
          this.newTimeDateRow.startTime = "06:00";
          this.newTimeDateRow.endTime = "18:00";
        }
      },
    },
  },
  created() { },
  mounted() {
    this.getAllLocationApi();
    this.checkForBannerAdverts();
  },
  data() {
    return {
      isBannerExist: true,
      downloadTemplateTextFile: "Download Template",
      videoUploadRequirements: "Video Upload Requirements",
      imageUploadBtnShow: true,
      LoaderUploadFiles: false,
      textEdit: textEdit,
      deleteSvg: deleteIcon,
      showaddBtn: false,
      hideNewRow: false,
      goalNameRequired: ref(""),
      goalTimeRequired: ref(""),
      GoalTimeSaved: false,

      loaderProgress: null,
      previewFile: null,

      alwaysOn: true,
      videoAlwaysOn: true,
      editId: "",
      locationSvg: locationSvg,
      deviceLocationSvg: deviceLocationSvg,
      getMultipleLocationsValue: [],
      displayIntervalText: "Display Duration (Seconds)",
      opened: false,
      crossSvg: crossSvg,
      mediafilesArray: [],
      editTitleText: "",
      photoIcon: photoIcon,
      ClockIcon: ClockIconSvg,
      SoundOffSvg: SoundOffSvg,
      EditIcon: EditIcon,
      playerToggleActive: true,
      linkImageToggleActive: false,
      downlaodTemplateModal: false,
      videoRequirementsModal: false,
      uploadMainHeadings: "Upload Image",
      mainHeading: "Image:",
      textInput: "",
      AdvertTypeValue: "text",
      sliderValue: 6,
      // videoSliderValue : 6,
      DeviceTypeValue: "Any Device Type",
      LocationValue: "",
      LocationOption: [],
      AdvertTypeOption: [
        {
          value: "text",
          label: "Text",
        },
        {
          value: "image",
          label: "Image",
        },
        {
          value: "video",
          label: "Video",
          disabled: false
        },
        {
          value: "banner",
          label: "Banner",
          disabled: false
        },
      ],
      DeviceTypeOption: [
        {
          value: "Walker",
          label: "Walker Only",
        },
        {
          value: "Cart",
          label: "Cart Only",
        },
        {
          value: "Any Device Type",
          label: "Any Device Type",
        },
      ],
      value: "",
      imageSrc: SoundOnSvg,
      SoundOnImage: SoundOnSvg,
      titleSound: "Sound On",
      checkSoundValue: true,
      titleName: "",
      isActive: false,
      week: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      newGoalTime: {
        name: "",
        goalTime: "",
        activeTimeDays: [],
      },
      selectedTimePicker: null,
      timeFormat: "hh:mm a",
      valueFormat: "HH:mm",
      editData: "",
      editDialogVisible: true,
      counterDialogVisible: false,
      timePickerButtonText: "OK",
      isInputFocused: false,
      isInputFocusedMin: false,
      initialHours: "00",
      initialMinutes: "00",
      time: {
        minutes: "00",
        hours: "00",
      },
      timeDateRow: [
        {
          startTime: "",
          endTime: "",
          days: [],
        },
      ],
      newTimeDateRow: {
        startTime: "00:00",
        endTime: "23:59",
        days: [],
      },
      isSaving: false,
      spinnerLoader: false,
      isAdding: false,
      errorMessage: null,
    };
  },
  computed: {

    displayIntervalHeading() {
      if (this.AdvertTypeValue == "image") {
        return "Display Duration (Seconds)";
      }
      if (this.AdvertTypeValue == "text") {
        return "Display Duration (Seconds)";
      }

      if (this.AdvertTypeValue == "banner") {
        return "Change Interval (Seconds)";
      }
    },

    changeHeading() {
      if (this.AdvertTypeValue == "image") {
        return "Image:";
      }
      if (this.AdvertTypeValue == "video") {
        return "Video:";
      }
      if (this.AdvertTypeValue == "banner") {
        // this.displayIntervalText = "Change Interval (Seconds)";
        return "Banner:";
      }
    },
    buttonText() {
      if (this.AdvertTypeValue == "image") {
        return "Add Image";
      }
      if (this.AdvertTypeValue == "video") {
        return "Add Video";
      }
      if (this.AdvertTypeValue == "banner") {
        return "Add Image";
      }
    },
    changeUplaodHeading() {
      if (this.AdvertTypeValue == "image") {
        return "Upload Image";
      }
      if (this.AdvertTypeValue == "video") {
        return "Upload Video - Wi-Fi Only";
      }
      if (this.AdvertTypeValue == "banner") {
        return "Upload Image";
      }
    },
    computedSliderValue: {
      get() {
        return parseFloat(this.sliderValue);
      },
      set(value) {
        this.sliderValue = value;
      },
    },
  },
  methods: {

    async checkForBannerAdverts() {
      const isBannerExist = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/advertisements/banner/exists`,
        );
        this.isBannerExist = isBannerExist.exists;
    },
    handleSuccess(reponse, file, fileList) {

      const fileExists = this.mediafilesArray.some(
        (item) => item.name === file.name
      );
    
      if (fileExists) {
        this.$vToastify.warning("This file has already been added.");
        return;
      }
      this.handleFileUpload(file);
  
    },
    handleProgress (event, file, fileList) {
      this.loaderProgress = event.percent;
    },  
    handleRemove(file) {
      this.mediafilesArray = this.mediafilesArray.filter(item => item.name !== file.name);
    },
    handlePreview(file) {
      this.previewFile = file
    },

    handleExceed(files, fileList) {
      console.log('Exceeded files:', files, fileList);
      this.$vToastify.warning(
        `You can only upload up to 
        ${ this.AdvertTypeValue == 'image' || this.AdvertTypeValue == 'video' ? 1 : 10 } 
         ${this.AdvertTypeValue == 'video' ? 'video' : 'image'} 
         file${fileList.length > 1 ? 's' : ''}.`
      );
    },
    getFileNameFromUrl(url) {
      const parts = url.split('/');
      return parts[parts.length - 1];
    },
    downloadTemplate(fileName) {
      // Get the base URL from the runtime configuration
      const baseUrl = this.$config.baseUrl;

      if (!baseUrl) {
        console.error('Base URL is not defined');
        return;
      }

      // Construct the full file URL
      const fileUrl = `${baseUrl}${fileName}`;

      // Trigger the file download
      const a = document.createElement('a');
      a.href = fileUrl;
      a.download = fileName;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      this.downlaodTemplateModal = false;
    },
    showLocationOptions(optionName) {
      let parts = optionName.split(" ");
      let formattedText = parts.slice(0, 2).join(" ") + " - " + parts.slice(2).join(" ");
      return formattedText;

    },
    showSelectSection(section) {
      this.getMultipleLocationsValue.push(section.number);
    },
    async getAllLocationApi() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/advertisements/sections/`
        );
        if (res) {
          this.LocationOption = res;
        }
      } catch (err) {
        console.error("ERROR", err);
      }
    },
    downlaodFile(file) {
      this.previewFile = file;
    },
    removeIndexImage(index, item) {
      this.mediafilesArray = this.mediafilesArray.filter(i => i.name !== item.name);
      if (this.mediafilesArray.length == 0) {
        this.imageUploadBtnShow = true;
      }
    },
    async handleFileUpload(file) {
      let uplaodKey = this.$auth.$storage.getLocalStorage("user")
      this.LoaderUploadFiles = true;
      const formData = new FormData();
      const actualFile = file.raw ? file.raw : file;
      formData.append("media[]", actualFile);
      try {
        this.$auth
          .request({
            url: `/courses/${uplaodKey.course_id}/media-upload`,
            method: 'post',
            data: formData,
          })
          .then(res => {
            if (res) {
              let responseData = res.data;
              responseData.forEach((item) => {
                let data = {
                  name: item.originalName,
                  url: item.imageUrl,
                };
                this.mediafilesArray.push(data);
                if (this.AdvertTypeValue !== 'banner') {
                  this.imageUploadBtnShow = false;
                } 
              });
            }
          })
          .catch(error => {
            console.error("Upload failed:", error);
            if (error.response.status === 413) {
              this.$vToastify.error("Please ensure the file is less than 10MB");
            } else {
              this.$vToastify.error("Upload failed");
            }
            this.$refs.uploadFileAdvertisement?.clearFiles()
            this.mediafilesArray = []
          });
      } catch (err) {
        console.error("ERRoR", err);
        this.$vToastify.error("An error occurred during upload. 2");
      } finally {
        this.LoaderUploadFiles = false; 
        this.loaderProgress = null;
      }
      
    },
    UplaodImage() {
      document.getElementById("fileid").click();
    },
    async getEditModalData(data) {
      this.editId = data.id;
      let id = data.id;
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/advertisements/${id}`
        );
        this.setEditModalData(res);
      } catch (err) {
        console.error("ERRoR", err);
      }
    },
    async callEditPostApi() {
      await this.addGoalTime();
      this.hideNewRow = true;
      this.isAdding = true;
      // let id = this.editId;
      let payload = {
        sections: this.getMultipleLocationsValue,
        displayTime: this.sliderValue,
        type: this.AdvertTypeValue,
        deviceType: this.DeviceTypeValue,
        sound: this.checkSoundValue,
        canExit: this.playerToggleActive,
        mediaNames: this.mediafilesArray,
        active: this.isActive,
        activeTimeDays: this.newGoalTime.activeTimeDays,
        linkToFoodAndBev: this.linkImageToggleActive,
        text: this.textInput,
        title: this.titleName,
      };
    
      this.$vToastify.removeToast();
      try {
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/advertisements`,
          payload
        );
        if (res) {
          this.spinnerLoader = false;
        }
        if (res.message.includes("successfully")) {
          this.$emit("updateGoalTimes", { ...this.newGoalTime, id: res.id });
          this.$vToastify.success("Add Advertisement Successfully!");
        }
      } catch (err) {
        this.spinnerLoader = true;
        console.log("ERRoR", err.reponse);
        this.$vToastify.error("Something Went Wrong");
        this.$emit("closeModal");
      } finally {
        this.isSaving = false;
      }
    },
    setEditModalData(res) {
      this.editTitleText = res.title;
      this.isActive = res.active;
      this.checkSoundValue = res.sound;
      if (res.sound == true) {
        this.titleSound = "Sound On";
        this.imageSrc = this.SoundOnImage;
      } else {
        this.titleSound = "Sound Off";
        this.imageSrc = this.SoundOffSvg;
      }
      this.AdvertTypeValue = res.type;
      this.DeviceTypeValue = res.deviceType;
      // this.LocationOption = res.section;
      this.sliderValue = res.displayTime;
      this.linkImageToggleActive = res.linkToFoodAndBev;
      this.playerToggleActive = res.canExist;
      this.textInput = res.text;
      this.mediafilesArray = res.mediaNames;
      if (res.bannerInterval != null) {
        this.AdvertTypeValue = "banner";
      }
      this.editData = res;
      this.newGoalTime.isActive = res.active;
      // this.newGoalTime.name = data.name;
      // this.newGoalTime.goalTime = data.goalTime;
    },
    renderOption(item) { },
    openModal() {
      if (this.AdvertTypeValue != "video") {
        this.downlaodTemplateModal = true;
      } else if (this.AdvertTypeValue === "video") {
        this.videoRequirementsModal = true;
      }
    },
    setRange() {
      this.sliderValue = this.inputValue;
    },
    ChangeSoundStatus(soundValue) {
      if (this.checkSoundValue == true) {
        this.titleSound = "Sound Off";
        this.imageSrc = this.SoundOffSvg;
        this.checkSoundValue = false;
      } else if (this.checkSoundValue == false) {
        this.titleSound = "Sound On";
        this.imageSrc = this.SoundOnImage;
        this.checkSoundValue = true;
      }
    },
    //---------------GOALTIME VALIDATION---------------
    validateGoalTime() {
      if (this.newGoalTime.goalTime == "" || this.newGoalTime.name == "") {
        return false;
      } else {
        return true;
      }
    },
    //-------------FORMAT GOALTIME-------------------
    goalTimeFormat(time) {
      let newTime;
      if (time.toString().length < 2) {
        newTime = "0" + time;
      } else if (time.toString().length == 2) {
        newTime = time;
      }
      return newTime;
    },
    //---------------UPDATE GOALTIME-----------------
    async updateGoalTime() {
      this.hideNewRow = true;
      this.newGoalTime.id = this.editData ? this.editData.id : "";
      this.newGoalTime.goalTime =
        this.goalTimeFormat(this.time.hours) +
        ":" +
        this.goalTimeFormat(this.time.minutes);
      this.newGoalTime.activeTimeDays = this.editData
        ? this.editData.activeTimeDays
        : "";
      let id = this.editData ? this.editData.id : "";
      let validation = await this.validateGoalTime();
      if (validation == false) {
        return;
      }
      let notificationId;
      // await this.addGoalTime()
      this.hideNewRow = true;
      this.isSaving = true;
      try {
        this.$vToastify.removeToast();
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goaltime/postUpdateGoalTime/${id}`,
          this.newGoalTime
        );
        notificationId = this.$vToastify.success("Updated Successfully!");
        this.$emit("updated", this.newGoalTime);
      } catch (err) { }
    },
    //------------SELECT/UNSELECT DAYS-----------------
    selectWeekday(day) {
      this.alwaysOn = false;
      if (this.newTimeDateRow.days.includes(day)) {
        let index = this.newTimeDateRow.days.indexOf(day);
        this.newTimeDateRow.days.splice(index, 1);
      } else {
        this.newTimeDateRow.days.push(day);
      }
    },
    //---------------ADD GOALTIME------------------------
    addGoalTime() {
      if (this.alwaysOn) {
        this.newTimeDateRow.days = [
          "mon",
          "tue",
          "wed",
          "thu",
          "fri",
          "sat",
          "sun",
        ];
      }
      this.newGoalTime.activeTimeDays.unshift({ ...this.newTimeDateRow });
      this.newTimeDateRow.days = [
        "mon",
        "tue",
        "wed",
        "thu",
        "fri",
        "sat",
        "sun",
      ];
      this.newTimeDateRow.startTime = "06:00";
      this.newTimeDateRow.endTime = "18:00";
      this.errorMessage = null;
    },
    //-------------- DELETE GOAL TIME -------------------
    deleteGoalTime(id) {
      const spliceIndex = this.newGoalTime.activeTimeDays.findIndex(
        (row, index) => index === id
      );
      if (spliceIndex != -1) {
        this.newGoalTime.activeTimeDays.splice(spliceIndex, 1);
      }
    },
    //-------------- DELETE ALL VGT's -------------------
    async deleteAdvertisement() {
      this.$emit("deleteVGT", this.editGoalTimeData);
      // this.editData.activeTimeDays.splice(0, this.editData.activeTimeDays.length)
    },
    //-------------- TOGGLE GOALTIME DAYS ------------------
    toggleWeekday(row, day) {
      if (row.days.includes(day)) {
        const index = row.days.indexOf(day);
        row.days.splice(index, 1);
      } else {
        row.days.push(day);
      }
    },
    //------------ FORMAT START/END TIME--------------------
    formatTime(time) {
      let newTime;
      if (time.length == 1) {
        newTime = "0" + time + ":" + "00";
      }
      if (time.length == 2) {
        newTime = time + ":" + "00";
      }
      return newTime;
    },
    selectAllDays() {
      if (this.alwaysOn != true) {
        return;
      }
      let days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
      let limit = this.newGoalTime.activeTimeDays.length;
      for (let i = 0; i < limit; i++) {
        this.newGoalTime.activeTimeDays[i].days = days;
      }
    },
    //---------------- SAVE CHANGES AND CLOSE ------------------
    async saveChanges() {
      if (!this.titleName || this.titleName.trim() === '') {
        this.$vToastify.error("Please enter a name for the advertisement.");
        return;
      }
        
      if (this.AdvertTypeValue === 'text' && (!this.textInput || this.textInput.trim() === '')) {
        this.$vToastify.warning("Please enter the advertisement text.");
        return
      } 
      
      if ( this.AdvertTypeValue !== 'text' && this.mediafilesArray.length === 0) {
        this.$vToastify.warning(`Please upload a file for the ${this.AdvertTypeValue.toUpperCase()} advertisement.`);
        return
      } 

      if (this.AdvertTypeValue !== 'banner' && this.getMultipleLocationsValue.length === 0) {
        this.$vToastify.warning("Please select at least one location.");
        return;
      }

      if (!this.sliderValue ) {
        this.$vToastify.warning("Please set a display duration.");
        return;
      }
      
      this.spinnerLoader = true;
      this.callEditPostApi();
    },
    functiontime() {
      this.$nextTick(() => {
        document.querySelector(".el-time-panel__btn.confirm").textContent =
          "Save";
      });
      this.$nextTick(() => {
        document.querySelector(".el-time-panel__btn.cancel").style.display =
          "none";
      });
    },
    //--------------- CLOSE DIALOG ---------------------
    closeDialog() {
      this.$emit("saveGoalTime");
    },
    //---------------- INPUT LIMITS CONTROLLER --------------------
    handleHoursInput() {
      if (this.time.hours > 23) {
        this.time.hours = 23;
      } else if (this.time.hours < 0) {
        this.time.hours = 0;
      }
    },
    handleMinutesInput(event) {
      const charCode = event.charCode;
      if ((charCode < 48 || charCode > 57) && charCode !== 8) {
        event.preventDefault();
      }
      const input = this.time.minutes.replace(/[^0-9]/g, "");
      const minutes = parseInt(input, 10);
      if (isNaN(minutes) || minutes < 0) {
        this.time.minutes = "";
      } else if (minutes === 0) {
        this.time.minutes = "0";
      } else if (minutes < 10) {
        this.time.minutes = minutes.toString().replace(/^0+/, "");
      } else if (minutes >= 60) {
        this.time.minutes = "59";
      } else {
        this.time.minutes = minutes.toString().slice(0, 2);
      }
    },
    //--------------- INCREMENT HOURS --------------------
    incrementHours() {
      if (this.time.hours < 23) {
        this.time.hours++;
      } else if (this.time.hours == 23) {
        this.time.hours = 0;
      }
      this.time.hours = this.time.hours.toString().padStart(2, "0");
      this.initialHours = this.time.hours;
    },
    //--------------- DECREMENT HOURS --------------------
    decrementHours() {
      if (this.time.hours > 0) {
        this.time.hours--;
      } else if (this.time.hours == 0) {
        this.time.hours = 23;
      }
      this.time.hours = this.time.hours.toString().padStart(2, "0");
      this.initialHours = this.time.hours;
    },
    //--------------- INCREMENT MINS --------------------
    incrementMinutes() {
      if (this.time.minutes < 59) {
        this.time.minutes++;
      } else if (this.time.minutes == 59) {
        this.time.minutes = 0;
      }
      this.time.minutes = this.time.minutes.toString().padStart(2, "0");
      this.initialMinutes = this.time.minutes;
    },
    //--------------- DECREMENT MINS --------------------
    decrementMinutes() {
      if (this.time.minutes > 0) {
        this.time.minutes--;
      } else if (this.time.minutes == 0) {
        this.time.minutes = 59;
      }
      this.time.minutes = this.time.minutes.toString().padStart(2, "0");
      this.initialMinutes = this.time.minutes;
    },
    //-----------FULL NAME FOR DAY---------------------
    dayName(day) {
      let name;
      if (day == "mon") {
        name = "Monday";
      }
      if (day == "tue") {
        name = "Tuesday";
      }
      if (day == "wed") {
        name = "Wednesday";
      }
      if (day == "thu") {
        name = "Thursday";
      }
      if (day == "fri") {
        name = "Friday";
      }
      if (day == "sat") {
        name = "Saturday";
      }
      if (day == "sun") {
        name = "Sunday";
      }
      return name;
    },
    //----------Toggle Timepicker Border------------
    toggleBorder(index, number) {
      if (this.selectedTimePicker === index + number.toString()) {
        this.selectedTimePicker = null;
      } else {
        this.selectedTimePicker = index + number.toString();
      }
    },
  },
};
</script>
<style>
.el-select-dropdown__item.is-disabled:hover {
  background-color: #606266 !important;
}

.el-dialog__headerbtn .el-dialog__close {
  font-size: 22px;
}

.el-select-dropdown.is-multiple .el-select-dropdown__item.selected {
  background-color: #3f3e3e !important;
  color: #fff !important;
}

.range-head-text-style {
  color: #fff;
  margin-left: 8px;
  font-family: Roboto;
  font-size: 14px;
  font-weight: 400;
  line-height: 14px;
}

.el-slider__bar {
  color: #89bf40 !important;
  background-color: #89bf40;
}

.el-slider__button {
  color: #89bf40 !important;
  background-color: #89bf40;
  border: 2px solid #89bf40;
}
</style>
<style scoped>
.style-adjust-text {
  font-family: Roboto;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 400;
  margin-top: 2px;
  color: #fff;
}

.set-calender-style {
  width: 68%;
}

.crossBtnStyle {
  cursor: pointer;
}

.adjust-toggle {
  margin-right: 10px;
}

.set-width {
  width: 1400px !important;
}

.scroll-div {
  max-height: 150px;
  /* Set your desired height */
  overflow-x: hidden;
  overflow-y: auto;
  padding: 0 15px 0 0;
}

::-webkit-scrollbar {
  width: 5px;
  /* Width of the scrollbar */
}

.sub-display-style {
  font-family: Roboto;
  font-size: 13px;
  margin-top: 8px;
  font-weight: 400;
  line-height: 12px;
  color: #a4a4a4;
}

.goal_time_name_required .el-input__inner:focus {
  box-shadow: 0 0 0 1px #b92e34 !important;
}

.goal_time_required {
  border: 1px solid #b92e34;
  border-radius: 4px;
}

::v-deep .el-icon-time {
  display: none !important;
}

.bordered {
  border: 1px solid #89bf40 !important;
}

.switch-align-goal {
  width: 365px;
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
  .switch-align-goal {
    width: 345px !important;
  }

  .set-calender-style {
    width: 38%;
  }
}

.upload-file-text-style {
  font-family: Roboto;
  font-size: 14px;
  font-weight: 400;
  color: #89bf40;
  margin-left: 18px;
  line-height: 16px;
  cursor: pointer;
}

.adjust-upload-file-style {
  width: 80px;
  height: 60px;
  gap: 0px;
}

.checkbox-style {
  /* Hide the default checkbox */
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  /* Define the size of the checkbox */
  width: 20px;
  height: 20px;
  /* Set the background color */
  background-color: #3f3e3e;
  /* Add border and rounded corners */
  border: 1px solid #ccc;
  border-radius: 3px;
  /* Position the checkmark in the center */
  position: relative;
}

/* Define the tick mark */
.checkbox-style::before {
  content: "";
  /* No content initially */
  display: inline-block;
  /* Define the size and style of the tick mark */
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  font-size: 16px;
  color: white;
  /* Set the color of the tick mark */
  /* Position the tick mark in the center */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  /* Center the tick mark */
}

/* Define the style when checkbox is checked */
.checkbox-style:checked::before {
  content: "\2713";
  /* Show the tick mark when checked */
  background-color: #89bf40;
  color: white;
  /* Set the color of the tick mark when checked */
  width: 20px;
  height: 20px;
}

.template-modal-style>>>.el-dialog {
  background-color: #3f3e3e;
  max-width: 250px;
}

.video-requirement-modal b {
  font-weight: 900;
}

.template-btn-style:hover {
  color: #89bf40 !important;
  background: #222 !important;
  border-radius: 4px !important;
  border: 2px solid #89bf40;
  height: 30px;
  max-width: 100% !important;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
}

.template-btn-style {
  color: #89bf40 !important;
  background: #222 !important;
  border-radius: 4px !important;
  border: 2px solid #89bf40;
  height: 30px;
  width: 85%;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  white-space: nowrap;
  /* Prevent text from wrapping */
  overflow: hidden;
  /* Hide overflowing text */
  text-overflow: ellipsis;
  /* Display an ellipsis (...) to indicate text overflow */
}

.template-modal-style>>>.el-dialog__body {
  padding: 0px 12px 20px 20px !important;
  word-break: unset;
}

.template-div-head-style {
  font-family: Barlow Condensed;
  font-size: 15px;
  font-weight: 500;
  line-height: 15px;
  color: #ffffff;
  margin-left: 6px;
  padding-top: 6px;
  white-space: nowrap;
}

.img-text-head {
  font-family: Roboto;
  font-size: 14px;
  color: #fff;
  margin-left: 9px;
  padding-top: 8px;
}

.sub-title-text {
  padding-top: 5px;
  padding-right: 8px;
  font-family: Roboto;
  font-size: 10px;
  color: #a4a4a4;
}

.template-download-text-style {
  font-size: 10px;
  color: white;
}

.adjust-style {
  margin-left: 0px;
}

.download-template-text-style {
  font-family: Roboto;
  font-size: 10px;
  color: #89bf40;
}

.uplaod-image-btn {
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 7px 23px !important;
  color: #fff;
}

.inner-upload-btn {
    flex-direction: row;
    display: flex;
    font-size: 14px;
    gap: 10px;
    align-items: center;
}


.upload-block-style {
  border: 4px solid #353535;
  background-color: #353535;
  border-radius: 4px;
  margin-top: 15px;
}

.link-image-text {
  font-family: Roboto;
  font-size: 12px;
  color: #fff;
  padding-top: 4px;
  padding-left: 3px;
}

.text-input-style>>>.el-input__inner {
  background: #3f3e3e !important;
}

.Advertisement-text-style {
  font-family: Roboto;
  font-size: 12px;
  color: #fff;
}

.advertisement-text-sub-style {
  font-family: Roboto;
  font-size: 10px;
  color: #a4a4a4;
}

.menu-div-style {
  border: 4px solid #353535;
  background-color: #353535;
  border-radius: 4px;
  margin-top: 23px;
}

.text-input-dev-style {
  margin-top: 34px;
  border: 4px solid #353535;
  background-color: #353535;
  border-radius: 4px;
}

.text-section-head-style {
  font-family: Roboto;
  font-size: 16px;
  font-weight: 600;
  line-height: 16px;
  color: #ffffff;
}

.advertisement-weekdays {
  font-size: 14px !important;
}

.range-div-style {
  border: 4px solid #353535;
  background-color: #353535;
  border-radius: 4px;
}

.range-text-style {
  padding-top: 7px;
  padding-left: 10px;
  font-family: Roboto;
  font-size: 14px;
  font-weight: 400;
  line-height: 14px;
  text-align: left;
  color: #ffffff;
}

.input-style-range>>>.el-input__inner {
  margin-left: 22px;
  color: #fff;
  width: 62px;
  background: #3f3e3e !important;
  border-radius: #3f3e3e !important;
}

.label-text-style {
  font-family: Roboto;
  font-size: 10px;
  font-weight: 400;
  line-height: 12px;
  text-align: left;
  color: #a4a4a4;
  margin-bottom: 9px;
}

.advertisement-main-heading {
  font-family: Roboto;
  font-size: 16px;
  font-weight: 600;
  line-height: 16px;
  text-align: left;
  color: #ffffff;
}

::v-deep .el-input--prefix .el-input__inner {
  background: #3f3e3e !important;
}

.img-icon {
  font-size: 20px !important;
  padding-top: 7px !important;
}

.sound-on-off-style {
  padding-top: 2px;
  padding-right: 4px;
  font-family: Roboto;
  font-size: 14px;
  font-weight: 400;
  line-height: 12px;
  text-align: left;
  color: #fff;
}

.text-title-style {
  font-family: Roboto;
  font-size: 10px;
  font-weight: 400;
  line-height: 12px;
  text-align: left;
  color: #a4a4a4;
}

.input-width {
  width: 70%;
}

.goal-info-border {
  margin-left: 28px !important;
}

.input-field-style>>>.el-input__inner {
  background: #3f3e3e !important;
  border-radius: #3f3e3e !important;
}

.goaltime-table>>>.el-dialog__header {
  padding: 0px 23px 10px !important;
}

.header-title-text {
  font-family: Roboto;
  font-size: 8px;
  font-weight: 700;
  line-height: 12px;
  text-align: left;
  color: #ffffff;
}

.left-content {
  flex: 1;
}

.custom-dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.edit-advertisement-title {
  font-family: Barlow Condensed;
  font-size: 16px;
  font-weight: 600;
  line-height: 12px;
  text-align: left;
  color: #fff;
}

.switch-text-class {
  font-family: Barlow Condensed;
  font-size: 14px;
  font-weight: 500;
  line-height: 12px;
  text-align: left;
  color: #fff;
  padding-right: 7px;
}

.edit-advertisement-sub-title {
  font-family: Barlow Condensed;
  font-size: 19px;
  font-weight: 600;
  line-height: 15px;
  text-align: left;
  color: #ffffff;
}

::v-deep .el-icon-time {
  display: none !important;
}

.bordered {
  border: 1px solid #89bf40 !important;
}

::v-deep .inactive-row-notification .cell {
  color: #646464 !important;
}

::v-deep .el-pager li.active {
  background: #353535;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}

/* .margin-left-arrow {
  margin-left: 8px;
} */

.rotate-arrow-accending {
  transform: rotate(0deg);
}

.rotate-arrow-decending {
  transform: rotate(180deg);
}

::v-deep .rectangle .el-input__inner {
  background: #353535;
  padding: 10px 50px 10px 10px;
  gap: 9px;
  width: 220px;
  height: 40px;
  border-radius: 4px;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
  /* height: 18px; */
}

::v-deep .swith-dialog .el-switch__core:after {
  /* height: 14px; */
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #353535;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on {
  top: 1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: 1px !important;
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
.Advert-type-style{
  margin-top: 4px;
}

::v-deep .el-upload-list {
  display: none;
}

</style>
