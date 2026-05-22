<template>
<div class="round-control-widget" @dragover.stop>
    <!-- Round Control Popover Start -->
    <template  v-if="seen==false">
        <div class="highlighted-round-control-widget" id="hide">

        </div>
    </template>
    <!--  Round Control Popover  Ends -->
    <!-- Round Control Widget Start -->
    <div class="sidebar-module-main bar-main">
        <div class="widget-overlay" v-if="isLoading">
          <div class="center-overlay">
            <WhiteLoaderIcon class="" />
          </div>
        </div>
        <div class="players-round-left">
            <p>Round Control</p>
        </div>

        <el-row :gutter="10" class="settings-players-assistance-row">
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="players-control-info">
                <div class="grid-content bg-purple">
                    <div class="control-start-time">
                        <p>Start time:</p>
                    </div>
                    <div class="round-add-number" @click="incrementHours()">
                        <img src="~@/assests/icons/plus.svg" alt="">
                    </div>
                    <div class="round-number-control">
                        <span>{{ time.hours.toString().padStart(2, '0') }}</span>
                        <p>Hour</p>
                    </div>
                    <div class="round-minus-number" @click="decrementHours()">
                        <img src="~@/assests/icons/minus.svg" alt="">
                    </div>
                </div>
            </el-col>

            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="players-control-info">
                <div class="grid-content bg-purple min-count-player">
                    <div class="round-add-number" @click="incrementMins()">
                        <img src="~@/assests/icons/plus.svg" alt="">
                    </div>
                    <div class="round-number-control">
                        <span>{{ time.minutes.toString().padStart(2, '0') }}</span>
                        <p>Minute</p>
                    </div>
                    <div class="round-minus-number" @click="decrementMins()">
                        <img src="~@/assests/icons/minus.svg" alt="">
                    </div>
                </div>
            </el-col>

            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="players-control-info">
                <div class="grid-content bg-purple">
                    <div class="control-start-time">
                        <p>Start Hole:</p>
                    </div>
                    <div class="round-add-number" @click="incrementStartHole()">
                        <img src="~@/assests/icons/plus.svg" alt="">
                    </div>
                    <div class="round-number-control">
                        <span>{{ currentHole ? currentHole :'1'}}</span>
                        <p></p>
                    </div>
                    <div class="round-minus-number" @click="decrementStartHole()">
                        <img src="~@/assests/icons/minus.svg" alt="">
                    </div>
                </div>
            </el-col>
        </el-row>
        <div class="text-center round-line">
            <img src="~@/assests/icons/line-control-round.svg" alt="">
        </div>
        <div class="button-round start-control">
            <el-button type="success" :disabled='disableStartRound' @click="startRound()" class="w-100"><img src="~@/assests/icons/clock.svg" width="16" height="16" alt="">
                &nbsp; Start Round
            </el-button>
        </div>
        <div class="button-round reopen-control" v-if="hasRecentlyClosedRound">
            <el-button type="warning" @click="reopenRound()" class="w-100 reopen-round-btn">
                <img src="~@/assests/icons/clock.svg" width="16" height="16" alt="">
                &nbsp; Reopen Round
            </el-button>
        </div>
    </div>
    <!--  Round Information Widget  Ends -->

</div>
</template>

<script>
import "../../../assests/css/sidebar-module.css";
import {reactive} from "vue";
import {mapMutations,mapGetters} from "vuex";
import {checkVisibility} from '@/utils/helpers';
import WhiteLoaderIcon from '~/components/svgs/WhiteLoaderIcon'


export default {
    props: {
        roundControlSetupData:{
            type:Object,
            default:null
        },
        roundControlToggle: {
            type:Boolean,
            default:true,
        },
        playerData: {
            type: Object,
            default: null,
        },
        hasRecentlyClosedRound: {
            type: Boolean,
            default: false,
        },
        closedRoundId: {
            type: String,
            default: null,
        },
    },
    data() {
        return {
            isLoading: false,
            disableStartRound:false,
            roundControlDeviceId:'',
            currentHole:'',
            currentSectionNumber:'',
            seen: '',
            roundData: reactive({
                startTime: '',
                deviceId: '',
                sectionNumber:'',
            }),
            time: reactive({
                minutes: 0,
                hours: 0,
            }),
            start: 0,
        };
    },
    watch: {
        playerData: {
            immediate: true,
            deep: true,
            async handler(newValue, oldValue) {
                this.updateData(newValue)
            }
        },
        roundControlSetupData: {
            async handler(newValue, oldValue) {
                await this.defaultHole();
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
    },
    async mounted() {
        this.seen=checkVisibility(this.getWidgetOrder,"Round Control");
        this.setTime();
        this.defaultHole();
        // this.$store.dispatch('tagSideBar/setRoundInformation')
      },
    computed: {
        ...mapGetters('tagSideBar', ['getWidgetOrder','getRoundId','getRoundInformation']),

        roundControlSetup(){
            // console.log("Holes:>>",this.roundControlSetupData.holes.length)
            return this.roundControlSetupData ?
            (this.roundControlSetupData.holes ?
            this.roundControlSetupData.holes:'' ):'';
        }
    },
    data() {
        return {
            isLoading: false,
            disableStartRound:false,
            roundControlDeviceId:'',
            currentHole:'',
            currentSectionNumber:'',
            seen: '',
            roundData: reactive({
                startTime: '',
                deviceId: '',
                sectionNumber:'',
            }),
            time: reactive({
                minutes: 0,
                hours: 0,
            }),
            start: 0,
        };
    },
    methods: {
        // ...mapActions('tagSideBar', ['setRoundInformation']),
        ...mapMutations('tagSideBar', ['setRoundControlCheck','setStartRoundId']),
        //------------- START ROUND--------------------
        async startRound() {
            const hours = this.time.hours.toString().padStart(2, '0');
            const minutes = this.time.minutes.toString().padStart(2, '0');
            this.$emit('update-loading', true);
            this.isLoading = true;
            this.roundData.startTime = hours + ':' + minutes;
            this.roundData.deviceId = this.playerData.deviceId;
            this.roundData.sectionNumber=this.currentSectionNumber;
            this.disableStartRound=true;
            await this.manuallyStartingRound(this.roundData);
            this.disableStartRound=false;
            this.$emit('roundStarted');
            this.isLoading = false;
            this.$emit('update-loading', false);
        },
        //--------------Manually Starting Round----------------------
        async manuallyStartingRound(data){
        let payLoad=data;
        try{
            const res=await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/manuallyStartingRound`,payLoad);
            this.setRoundControlCheck(true)
            res ? this.setStartRoundId(res.roundId):'';
        }catch(error){
            console.log('err',error)
        }
        },
        //------------- UPDATE DATE ON ROUND CHANGE--------------------
        async updateData(newData) {
            // await this.setRoundInformation();
        },
        //--------------- SET TIME---------------------
        setTime() {
            let today = new Date();
            this.time.minutes = today.getMinutes();
            this.time.hours = today.getHours();
        },
        //--------------- INCREMENT HOURS---------------------
        incrementHours() {
            if (this.time.hours < 23) {
                this.time.hours++;
            }else if(this.time.hours == 23){
                this.time.hours=0;
            }
        },
        //--------------- DECREMENT HOURS---------------------
        decrementHours() {
            if (this.time.hours > 0) {
                this.time.hours--;
            }else if(this.time.hours == 0){
                this.time.hours=23;
            }
        },
        //--------------- INCREMENT MINS---------------------
        incrementMins() {
            if (this.time.minutes < 59) {
                this.time.minutes++;
            }else if(this.time.minutes == 59){
                this.time.minutes=0;
            }
        },
        //--------------- DECREMENT MINS---------------------
        decrementMins() {
            if (this.time.minutes > 0) {
                this.time.minutes--;
            }else if (this.time.minutes == 0) {
                this.time.minutes=59;
            }
        },
        defaultHole(){
            this.currentHole=this.roundControlSetup ? 
            (this.roundControlSetup[this.start] ? 
            this.roundControlSetup[this.start].hole:''):'';
            this.currentSectionNumber=this.roundControlSetup ? 
            (this.roundControlSetup[this.start] ? 
            this.roundControlSetup[this.start].section:''):'';
        },
        //--------------- INCREMENT START HOLE---------------------
        incrementStartHole() {
            if (this.start <17 && this.roundControlSetupData) {
                this.start++;
            }else if(this.start ==17 && this.roundControlSetupData){
                this.start=0;
            }
            this.currentHole=this.roundControlSetup ? 
            (this.roundControlSetup[this.start] ? 
            (this.roundControlSetup[this.start].hole):''):'';
            this.currentSectionNumber=this.roundControlSetup ? 
            (this.roundControlSetup[this.start] ? 
            (this.roundControlSetup[this.start].section):''):'';
        },
        //--------------- DECREMENT START HOLE---------------------
        decrementStartHole() {
            if (this.start > 0 && this.roundControlSetupData) {
            this.start--;
            }else if (this.start == 0 && this.roundControlSetupData) {
            this.start=17;
            }
            this.currentHole=this.roundControlSetup ? 
            (this.roundControlSetup[this.start] ? 
            (this.roundControlSetup[this.start].hole):''):'';
            this.currentSectionNumber=this.roundControlSetup ? 
            (this.roundControlSetup[this.start] ? 
            (this.roundControlSetup[this.start].section):''):'';
        },
        //------------- REOPEN ROUND--------------------
        async reopenRound() {
            this.$emit('reopen-round', {
                roundId: this.closedRoundId,
                deviceId: this.playerData.deviceId,
            });
        },

    },
    components: {}
}
</script>
