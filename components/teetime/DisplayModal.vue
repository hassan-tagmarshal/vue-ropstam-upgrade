<template>
    <div class="">
        <!-- Dialog Box Start -->
        <el-dialog title="Display Settings" :visible.sync="dialogVisible" @close="closeDialog" width="50%"
            class="detail-dialog-box usermanagement-table">
            <div class="py-2" style="border-top: 1px solid">
                <p class="text-white">
                </p>
            </div>

            <el-form label-width="120px" class="d-flex flex-column">
                <!-- <div> -->

                <!-- Teesheet Select Box -->
                <el-row class="d-flex flex-column gap-2 justify-content-center">
                    <div class="card-content">
                        <el-col>
                            <div class="d-flex justify-content-between align-items-center bar-main item-card">
                                <p class="modifier-heading m-0">Display Players 5 & 6</p>
                                <label class="switch pinning-switch">
                                    <input 
                                        class="white-dot" 
                                        id="checkbox" 
                                        type="checkbox" 
                                        v-model="displaySettings.additionalPlayers"
                                        @click="teetimePinning()" 
                                        :checked="teetimesDisplay.additionalPlayers.active"
                                    />
                                    <span class="slider round text-center">
                                        <span class="switch-button-tee-on switch-text" v-show="displaySettings.additionalPlayers">On</span>
                                        <span class="switch-button-tee-off switch-text" v-show="!displaySettings.additionalPlayers">Off</span>
                                    </span>
                                </label>
                            </div>
                        </el-col>
                    </div>
                </el-row>

                <el-row class="d-flex flex-column gap-2 justify-content-center">
                    <div class="card-content">
                        <el-col>
                            <div class="d-flex justify-content-between align-items-center bar-main item-card">
                                <p class="modifier-heading m-0">Display Caddies</p>
                                <label class="switch pinning-switch">
                                    <input 
                                        class="white-dot" 
                                        id="checkbox" 
                                        type="checkbox" 
                                        v-model="displaySettings.caddies" 
                                        @click="teetimePinning()" 
                                        :checked="teetimesDisplay.caddies.active"
                                    />
                                    <span class="slider round text-center">
                                        <span class="switch-button-tee-on switch-text" v-show="displaySettings.caddies">On</span>
                                        <span class="switch-button-tee-off switch-text" v-show="!displaySettings.caddies">Off</span>
                                    </span>
                                </label>
                            </div>
                        </el-col>
                    </div>
                </el-row>

                <el-row class="d-flex flex-column gap-2 justify-content-center">
                    <div class="card-content">
                        <el-col>
                            <div class="d-flex justify-content-between align-items-center bar-main item-card">
                                <p class="modifier-heading m-0">Display Data Directory</p>
                                <label class="switch pinning-switch">
                                    <input 
                                        class="white-dot" 
                                        id="checkbox" 
                                        type="checkbox" 
                                        v-model="displaySettings.dataDirectory" 
                                        @click="teetimePinning()" 
                                        :checked="teetimesDisplay.dataDirectory.active"
                                    />
                                    <span class="slider round text-center">
                                        <span class="switch-button-tee-on switch-text" v-show="displaySettings.dataDirectory">On</span>
                                        <span class="switch-button-tee-off switch-text" v-show="!displaySettings.dataDirectory">Off</span>
                                    </span>
                                </label>
                            </div>
                        </el-col>
                    </div>
                </el-row>

                <el-row class="d-flex flex-column gap-2 justify-content-center">
                    <div class="card-content">
                        <el-col>
                            <div class="d-flex justify-content-between align-items-center bar-main item-card">
                                <p class="modifier-heading m-0">Display Golf Genius Teetimes</p>
                                <label class="switch pinning-switch">
                                    <input 
                                        class="white-dot" 
                                        id="checkbox" 
                                        type="checkbox"
                                        v-model="displaySettings.golfGeniusTeetimes"  
                                        @click="teetimePinning()" 
                                        :checked="teetimesDisplay.golfGeniusTeetimes.active"
                                    />
                                    <span class="slider round text-center">
                                        <span class="switch-button-tee-on switch-text" v-show="displaySettings.golfGeniusTeetimes">On</span>
                                        <span class="switch-button-tee-off switch-text" v-show="!displaySettings.golfGeniusTeetimes">Off</span>
                                    </span>
                                </label>
                            </div>
                        </el-col>
                    </div>
                </el-row>

                <el-row class="d-flex flex-column gap-2 justify-content-center">
                    <div class="card-content">
                        <el-col>
                            <div class="d-flex justify-content-between align-items-center bar-main item-card">
                                <p class="modifier-heading m-0">Display Ignore Geofence Toggle</p>
                                <label class="switch pinning-switch">
                                    <input 
                                        class="white-dot" 
                                        id="checkbox" 
                                        type="checkbox"
                                        v-model="displaySettings.ignoreGeofenceToggle" 
                                        @click="teetimePinning()" 
                                        :checked="teetimesDisplay.ignoreGeofenceToggle.active"
                                    />
                                    <span class="slider round text-center">
                                        <span class="switch-button-tee-on switch-text" v-show="displaySettings.ignoreGeofenceToggle">On</span>
                                        <span class="switch-button-tee-off switch-text" v-show="!displaySettings.ignoreGeofenceToggle">Off</span>
                                    </span>
                                </label>
                            </div>
                        </el-col>
                    </div>
                </el-row>

                <el-row class="d-flex flex-column gap-2 justify-content-center">
                    <div class="card-content">
                        <el-col>
                            <div class="d-flex justify-content-between align-items-center bar-main item-card">
                                <p class="modifier-heading m-0">Display Player Data Collection Toggle</p>
                                <label class="switch pinning-switch">
                                    <input 
                                        class="white-dot" 
                                        id="checkbox" 
                                        type="checkbox"
                                        v-model="displaySettings.playerDataEntry" 
                                        @click="teetimePinning()" 
                                        :checked="teetimesDisplay.playerDataEntry.active"
                                    />
                                    <span class="slider round text-center">
                                        <span class="switch-button-tee-on switch-text" v-show="displaySettings.playerDataEntry">On</span>
                                        <span class="switch-button-tee-off switch-text" v-show="!displaySettings.playerDataEntry">Off</span>
                                    </span>
                                </label>
                            </div>
                        </el-col>
                    </div>
                </el-row>


            </el-form>
            <span slot="footer" class="dialog-footer mt-4">
        <div class="add-options card-subhead d-flex align-items-center justify-content-between gap-3">
          <span class="me-4 goaltime-cancel" @click="closeDialog" style="color: #606266">Cancel</span>
          <b-button variant="success" class="text-nowrap d-flex align-items-center justify-content-center gap-2 px-3"
          @click="updateDisplaySettings">
            <img :src="saveIcon" />
            Save
          </b-button>

          <!-- <el-button @click="addItem()" class="user-add-dialogue">
              <img
                :src="require('@/assests/icons/save-changes.svg')"
                alt="Save Icon"
                class="save-icon"
              />
              Save
            </el-button> -->
        </div>
      </span>
        </el-dialog>
        <!-- Details Dialog Box End -->
    </div>
</template>

<script>
/* Import the CSS file using the import statement */
import "@/assests/css/usermanagement.css";
import Vue from 'vue';

export default {
    data() {
        return {
            saveIcon: require("../../assests/icons/save-changes.svg"),

            disclaimer: { isActive: true, text: "" },

            fieldsData: {
                teetime: "",
            },
            name: "",
            group: "",

            active: true,
            modifiers: [],

            // SETUP MODIFIERS
            allModifiers: null,
            modifierActive: false,
            deleteConfirmation: false,
            checkValidation: false,
        
            displaySettings: {
                "additionalPlayers": this.teetimesDisplay.additionalPlayers.active,
                "caddies": this.teetimesDisplay.caddies.active,
                "dataDirectory": this.teetimesDisplay.dataDirectory.active,
                "golfGeniusTeetimes": this.teetimesDisplay.golfGeniusTeetimes.active,
                "ignoreGeofenceToggle": this.teetimesDisplay.ignoreGeofenceToggle.active,
                "playerDataEntry": this.teetimesDisplay.playerDataEntry.active
            },
        };
    },
    directives: {
        'v-model': Vue.directive('model'),
    },
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
        },
        teetimesDisplay: {
            type: Object,
            default: () => ({}),
        },
    },
    mounted() {
     },
    computed: {
       
    },
    created() {
        
    },
    methods: {
        teetimePinning() {
        },
        updateDisplaySettings() {
            const data = {
                "teetimesDisplay": this.displaySettings,
            };
            this.$store.dispatch('teetimes/updateTeetimeSetup', data)
            this.$emit("closeDialog")
        },
        closeDialog() {
            this.$emit("closeDialog")
        },
    },
};
</script>
<style scoped>
.white-dot {
    margin-left: 5px;
}
.delete-dialog {
    background-color: rgba(0, 0, 0, 0.5);
    /* 50% transparent black */
}

.text-style {
    color: #fff;
    font-weight: 400 !important;
    font-size: 18px !important;
    line-height: 24px !important;
    font-family: "Barlow Condensed" !important;
}

.sub-text-style {
    color: #fff;
    font-weight: 400 !important;
    font-size: 16px !important;
    line-height: 24px !important;
    font-family: "Barlow Condensed" !important;
}

.data-directory-cancel {
    color: #89bf40;
}

.data-directory-yes-style {
    background-color: #89bf40;
    border-radius: 4px !important;
    border: none !important;
    padding: 10px 4px !important;
}

::v-deep .el-dialog__header {
    padding: 20px 10px 8px 10px !important;
}

::v-deep .el-dialog__header .el-dialog__title {
    font-weight: 500 !important;
    font-size: 24px !important;
    line-height: 24px !important;
    font-family: "Barlow Condensed" !important;
}

.fixed-column-history .btn {
    background-color: transparent !important;
}

::v-deep .swith-dialog .el-switch__core {
    margin-bottom: 7px;
    height: 18px;
}

::v-deep .swith-dialog .el-switch__core:after {
    height: 14px;
}

::v-deep .user-fix .el-form-item__content {
    margin-left: 0px !important;
}

::v-deep .user-fix {
    margin-bottom: 0px !important;
}

::v-deep .el-form-item__error {
    position: unset !important;
    margin-bottom: 10px !important;
}

::v-deep .vue-country-select .dropdown-item.highlighted {
    background-color: #3f3e3e !important;
}

::v-deep .delete-dialog .el-dialog__body {
    word-break: keep-all !important;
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
    top: 1px !important;
    position: relative !important;
    font-size: 10px !important;
    padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
    position: relative !important;
    font-size: 10px !important;
    padding: 4px 4px 4px 27px !important;
}

::v-deep .vue__time-picker {
    display: inline-block;
    position: relative;
    font-size: 1em;
    width: 10em;
    font-family: sans-serif;
    vertical-align: middle;
    width: 110px;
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
    width: 50px !important;
    height: 25px !important;
}

.switch .slider.round:before {
    border-radius: 50%;
}
.switch .slider.round .switch-text {
    font-size: 10px;
}

.switch-button-tee {
    top: 1px !important;
}

span.dialog-footer.mt-4 {
    display: flex;
    width: 100%;
    justify-content: space-between;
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
    background: #3f3e3e;
    border: none;
    color: rgba(255, 255, 255, 0.5);
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
}

::v-deep .disclaimer-label .el-input__inner {
    border-radius: 4px !important;
    background: #3f3e3e !important;
}

.item-delete-dialogue {
    color: #fff !important;
    background: #606266 !important;
    border-radius: 4px !important;
    border: none !important;
    height: 37px !important;
    font-weight: 400 !important;
    margin-bottom: 5px !important;
    padding: 0px 15px !important;
}

.active-switch {
    display: flex;
    gap: 5px;
    align-items: center;
    justify-content: end;
    position: relative;
    top: -35px;
    right: 60px;
}

.switch-title {
    font-weight: 700;
    font-size: 16px;
    color: #ffffff;
}

.item-card {
    background: #353535 !important;
    padding: 15px 10px !important;
}

.card-content {
    display: flex;
    width: 100%;
    justify-content: space-between;
    gap: 5px;
}

.add-itemPrice input {
    padding: 10px;
    background-color: #4a4a4a !important;
    border-radius: 4px;
    border: none;
    height: 50px;
    width: 70px;
    color: rgba(255, 255, 255, 0.3);
    font-family: Roboto;
    font-size: 30px;
    font-style: normal;
    font-weight: 600;
    text-align: center;
}

.el-input__inner {
    height: 45px !important;
}

.add-options {
    width: 100%;
    text-align: end;
}

.modifiers-section {
    max-height: 320px;
    overflow-y: auto;
    border: 1px solid transparent;
}

/* Custom scrollbar styles */
/* .modifiers-section::-webkit-scrollbar {
        width: 5px;
        cursor: pointer;x
    }
    
    .modifiers-section::-webkit-scrollbar-track {
        background: #f1f1f1;
    }
    
    .modifiers-section::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 5px;
    }
    
    .modifiers-section::-webkit-scrollbar-thumb:hover {
        background: #555;
    } */

p.modifier-heading {
    color: #fff;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 100%;
    text-transform: capitalize;
}

.players-name-left {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.add-itemPrice input {
    padding: 10px;
    background-color: #4a4a4a !important;
    border-radius: 4px;
    border: none;
    height: 50px;
    width: 70px;
    color: rgba(255, 255, 255, 0.3);
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    text-align: center;
}

.players-name-left p {
    font-family: "Roboto";
    font-style: normal;
    font-weight: 600;
    font-size: 16px;
    line-height: 100%;
    margin: 0px 0px 0px 3px !important;
    padding: 5px 5px 2px !important;
    text-transform: capitalize;
    color: #ffffff;
}

.interaction-main input.el-input__inner {
    border: none;
    border-radius: 4px;
    color: #fff;
    height: 50px !important;
}

::v-deep .interaction-main input.el-input__inner {
    border: none;
    border-radius: 4px;
    color: #fff;
    height: 50px !important;
}
</style>