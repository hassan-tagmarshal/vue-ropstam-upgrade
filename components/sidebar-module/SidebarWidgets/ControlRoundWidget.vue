<template>
<div class="control-round-widget" @dragover.stop>
    <!-- Control Round Popover  Start -->
    <template  v-if="seen==false">
        <div class="highlighted-round-widget  p-0" id="hide">

        </div>
    </template>
    <!-- Control Round Popover  Ends -->

    <div class="sidebar-module-main bar-main">
        <!-- CONFIRM DELETION VIEW -->
        <div v-show="isShowRemove" class="round-control-confirm-box ">
            <el-row :gutter="10" class="settings-players-assistance-row">
                <p  class="text-white text-center">Are you sure you want to end this round?</p>
            </el-row>
            <el-row >
            <div class="players-values-confirm">
            <el-button type="info" class="remove-player-highlighted-exit" @click="isShowRemove = !isShowRemove">Cancel</el-button>
            <el-button type="danger" @click="endAndRemoveRound" class="edit-player-changes">
                <img src="~@/assests/icons/delete-icon.png" alt="">
                End Round
            </el-button>
            </div>
            </el-row>
        </div>
        <!-- END CONFIRM DELETION -->
        <!-- Control Round Widget Start -->
        <!-- Player Assistance Popover Start -->
        <div v-show="isShow" v-if="!isShowRemove">
            <div class="settings-round-control">
                <el-row :gutter="10" class="settings-players-assistance-row">
                    <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="players-control-info">
                        <div class="grid-content bg-purple">
                            <div class="control-start-time">
                                <p>Start time:</p>
                            </div>
                            <div class="round-add-number" @click="incrementHours">
                                <img src="~@/assests/icons/plus.svg" alt="">
                            </div>
                            <div class="round-number-control">
                                <span>{{ time.hours.toString().length < 2 ? '0' + time.hours : time.hours }}</span>
                                <p>Hour</p>
                            </div>
                            <div class="round-minus-number" @click="decrementHours">
                                <img src="~@/assests/icons/minus.svg" alt="">
                            </div>
                        </div>
                    </el-col>

                    <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="players-control-info">
                        <div class="grid-content bg-purple min-count-player">
                            <div class="round-add-number" @click="incrementMinutes">
                                <img src="~@/assests/icons/plus.svg" alt="">
                            </div>
                            <div class="round-number-control">
                                <span>{{ time.minutes.toString().length < 2 ? '0' + time.minutes : time.minutes }}</span>
                                <p>Minute</p>
                            </div>
                            <div class="round-minus-number" @click="decrementMinutes">
                                <img src="~@/assests/icons/minus.svg" alt="">
                            </div>
                        </div>
                    </el-col>

                </el-row>
            </div>
            <br />
            <div class="players-values">
                <el-button type="info" class="remove-player-highlighted-exit" @click="isShow = !isShow">Cancel</el-button>
                <el-button type="success" @click="changeTime(), isShow = !isShow" class="edit-player-changes">
                    Save
                </el-button>
            </div>
        </div>
        <!-- Player Assistance Popover  Ends -->
        <div v-show="!isShow" v-if="!isShowRemove">
            <div class="players-round-left">
                <p>Round Control</p>
            </div>
            <el-row :gutter="10" class="row-control-round">
                <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="players-control-info">
                    <div class="grid-content bg-purple control-round-time">
                        <p>
                            {{ startTime }}
                            <span>
                                Start time
                            </span>
                        </p>
                    </div>
                </el-col>

                <el-col :xs="24" :sm="24" :md="16" :lg="16" :xl="16" class="players-control-info">
                    <div class="grid-content bg-purple">
                        <el-button @click="showTimeBox" type="success" class="w-100 change-time-round">
                            <img src="~@/assests/icons/clock.svg" width="16" height="16" alt="">
                            &nbsp; Change Start Time
                        </el-button>
                    </div>
                </el-col>
            </el-row>
            <div class="text-center round-control-line">
                <img src="~@/assests/icons/round-line.svg" class="img-fluid" alt="">
            </div>
            <div class="button-round text-end">
                <el-button @click="isShowRemove=!isShowRemove" type="danger" class="remove-player-round"> End Round</el-button>
            </div>
        </div>

        <!--  Control Round Widget  Ends -->
    </div>
</div>
</template>

<script>
import "../../../assests/css/sidebar-module.css";
import {mapGetters,mapMutations} from "vuex";
import {reactive} from "vue";
import {checkVisibility} from '@/utils/helpers';

export default {
    props: {
        roundControlToggle: {
            type:Boolean,
            default:true,
        },
        playerData: {
            type: Object,
            default: null,
        },
        roundInfoData: {
            type:Object,
            default: null
        }
    },
    watch: {
        playerData: {
            immediate: true,
            deep: true,
            handler(newValue, oldValue) {
            }
        },
        roundControlToggle:{
            handler(newValue, oldValue) {
              this.seen=newValue;
            }
        },
        getWidgetOrder: {
            handler(newValue, oldValue) {
                this.seen=checkVisibility(newValue,"Round Control");
            }
        },
        roundInfoData: {
            async handler(newValue, oldValue){
                await this.updateCTime();
            }
        }
    },
    data() {
        return {
          startTime: '',
            seen: '',
            isShow: false,
            isShowRemove: false,
            roundId: "",
             hours: '01',
             minutes: '01',

          time: reactive({
            minutes: 0,
            hours: 0,
          }),
        };
    },

    computed: {
        ...mapGetters('tagSideBar', ['getRoundId','getWidgetOrder','getRoundControlTime', 'getRoundInformation','getRoundControlCheck']),
    },

  async mounted() {
    this.seen=checkVisibility(this.getWidgetOrder,"Round Control");
    await this.updateCTime();
  },

    methods: {
        ...mapMutations('tagSideBar', ['setRoundControlCheck','setEndRoundData']),
        //------------------ UPDATE  CTIME ---------------------
        updateCTime() {
            this.startTime = this.roundInfoData ? this.roundInfoData.startTime:'';
            this.setRecevidTime(this.startTime)
        },
        //------------------ SET TIME --------------------------
        setTime() {
            let today = new Date();
            this.time.minutes = today.getMinutes();
            this.time.hours = today.getHours();
        },
        //------------------ INCREMENT HOURS---------------------
        incrementHours() {
            this.time.hours < 23 ? this.time.hours++ :this.time.hours = 0;
             },
        //------------------ DECREMENT HOURS---------------------
        decrementHours() {
            this.time.hours >= 1 ? this.time.hours-- : this.time.hours =23
        },
        //---------------- INCREMENT MINUTES---------------------
        incrementMinutes() {
            this.time.minutes < 59 ? this.time.minutes++ : (this.time.hours++ && (this.time.minutes = 0))
        },
        //---------------- DECREMENT MINUTES---------------------
        decrementMinutes() {
            this.time.minutes >= 1 ? this.time.minutes-- : ((this.time.minutes = 59) && this.time.hours--) 
        },              
        //---------------TOGGLE CHANGE START TIME-----------------
        showTimeBox() {
            this.isShow = !this.isShow
            console.log(this.time,"",this.startTime)
        },
        //----------------CHANGE ROUND START TIME-----------------
        async changeTime() {
            let data= {
                roundId: this.getRoundId,
                time: this.time.hours + ":" + this.time.minutes,
            };
            try{
                const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/changeRoundStartTime`,data);
                 this.setNewTime();
            }catch(error){
            }
        },
        //----------------SET NEW TIME-----------------------------
        setNewTime(){
            let hr = this.time.hours.toString().length < 2 ? '0' + this.time.hours : this.time.hours;
            let mn = this.time.minutes.toString().length < 2 ? '0' + this.time.minutes : this.time.minutes
            this.startTime = hr + ":" + mn;
         },
       // -------------------SET RECEVID TIME--------------------
       setRecevidTime(time){
             if(time?.length > 0){
                const hours = time.split(':')[0]
                const minutes = time.split(':')[1]
                this.time.hours = hours
                this.time.minutes = minutes
             }
         },
         //-------------STORE ROUND DATA BEFORE ENDING-------------
         storeEndRoundData(playerData){
            let endRoundData={
                'color':playerData.color,
                'deviceId':playerData.deviceId,
                'icon':playerData.icon,
                'isCart':playerData.isCart,
                'lagLng':playerData.lagLng,
                'position':playerData.position,
                'tag':playerData.tag
            };
            return endRoundData;
         },
        //----------------END REMOVE ROUND------------------------
        async endAndRemoveRound() {
            let endRoundData=await this.storeEndRoundData(this.playerData);
            this.setEndRoundData(endRoundData);
            try{
                const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/endAndRemoveRound/${this.getRoundId}`);
                await this.setRoundControlCheck(false)
                this.isShowRemove = !this.isShowRemove;
            }catch(error){
            }
        },
    },
    components: {}
}   
</script>
