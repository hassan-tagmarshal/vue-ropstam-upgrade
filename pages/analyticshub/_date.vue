<template>
    <div class="interaction-main">
        <el-container class="container-main-interactions">
            <el-header>
                <HeaderTee @sideBarToggle="isShow = !isShow" />
            </el-header>
            <Transition duration="100" name="bounce">
                <SideBar v-if="isShow" />
            </Transition>
            <el-main class="interaction-main-head">
                <!-- Sub-Head Analytics hub -->
                <el-row :gutter="10" class="caddie-player-row mt-4">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                        <div class="w-100 alignment-subhead-active">
                            <el-row class="mobile-header">
                                <div class="w-100 d-flex align-items-center column-header-responsive">
                                    <el-col :xs="24" :sm="24" :md="12" :lg="6" :xl="6" class="no_padding">
                                        <div class="grid-content bg-purple analytical-heading">
                                            <p>Analytics hub</p> 
                                        </div>
                                    </el-col>
                                    <el-col :xs="24" :sm="24" :md="12" :lg="4" :xl="4" class="no_padding me-2">
                                        <div class="grid-content bg-purple-light">
                                            <p class="m-0 analytical-options">Round length </p>
                                            <el-select v-model="roundLengthDefault" placeholder="Select" @change="checkDropdownChanges">
                                                <el-option v-for="item in roundLength" :key="item.value"
                                                    :label="item.label" :value="item.value">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                    <el-col :xs="24" :sm="24" :md="12" :lg="4" :xl="4" class="no_padding me-2">
                                        <div class="grid-content bg-purple-light">
                                            <p class="m-0 analytical-options">Hole combinations: </p>
                                            <el-select v-model="holeComboDefault" placeholder="Select" @change="checkDropdownChanges">
                                                <el-option v-for="item in holeCombinations" :key="item.name"
                                                    :label="item.label" :value="item.name">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                    <el-col :xs="24" :sm="24" :md="12" :lg="4" :xl="4" class="no_padding me-2">
                                        <div class="grid-content bg-purple-light">
                                            <p class="m-0 analytical-options">Starting hole:</p>
                                            <el-select v-model="startHoleDefault" placeholder="Select" @change="checkDropdownChanges">
                                                <el-option v-for="item in startHole" :key="item.name"
                                                    :label="item.name" :value="item.section">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                    <el-col :xs="24" :sm="24" :md="12" :lg="4" :xl="4" class="no_padding me-2">
                                        <div class="grid-content bg-purple-light">
                                            <p class="m-0 analytical-options">Playing group sizes:</p>
                                            <el-select v-model="groupSizeDefault" placeholder="Select" @change="checkDropdownChanges">
                                                <el-option v-for="item in groupSize" :key="item.value"
                                                    :label="item.label" :value="item.value">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                </div>

                            </el-row>
                        </div>
                    </el-col>

                    <div class="d-flex w-75 pt-3 item-buttons-mobile">
                        <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="11">
                            <div class="grid-content bg-purple-light">
                                <div class="demo-input-suffix me-2">
                                    <Calendar @report-date="handleReportDate" :url-date="urlDate"/>

                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="7" class="no_padding">
                            <div class="grid-content bg-purple-light btn-generate me-2">
                                <el-button 
                                    type="success" 
                                    :disabled="isGenerateButtonDisabled" 
                                    :class="{ 'disabled-button': isGenerateButtonDisabled }" 
                                    @click="getDayAnalytics">  
                                    <img class="refresh" v-if="isLoading" src="../../assests/icons/refresh.gif" />
                                    <img v-else src="../../assests/icons/generate-analytics-hub.svg" />
                                    Generate report</el-button>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="7" class="no_padding">
                            <div class="grid-content bg-purple-light">
                                <span class="btn-export" :class="{ disabledExport: isDisabled }">Export Report</span>
                            </div>
                        </el-col>
                    </div>

                </el-row>
                <!-- End Sub-Head Analytics hub -->
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card rounded">
                            <GroupTracked />
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                        <div class="grid-content bg-analytics-card rounded">
                            <AverageRound />
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card  rounded">
                            <WeatherConditions class="weather-output" />
                        </div>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                        <div class="grid-content bg-analytics-card rounded">
                            <PlayerGroupPerformance />
                        </div>
                    </el-col>

                </el-row>
                <el-row :gutter="20" class="my-3">
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card rounded">
                            <CourseInteractions />
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                        <div class="grid-content bg-analytics-card rounded">
                            <HoleStats />
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card rounded">
                            <paceDistribution />
                        </div>
                    </el-col>
                </el-row>
                <!-- End Analytics hub Content -->
            </el-main>
        </el-container>
        <!-- Page Header Start -->
        <!-- Page Header End -->
    </div>
</template>

<script>
import "../../assests/css/interactions.css";
import HeaderTee from "../../components/header/HeaderTee.vue";
import GroupTracked from "../../components/analytics-hub-day/group-tracked/groupTracked.vue";
import AverageRound from "../../components/analytics-hub-day/average-round-time/averageRound.vue";
import PlayerGroupPerformance from "../../components/analytics-hub-day/player-group-performance/playerGroupPerformance.vue";
import CourseInteractions from "../../components/analytics-hub-day/course-interactions/courseInteractions.vue";
import paceDistribution from "../../components/analytics-hub-day/pace-distribution/paceDistribution.vue";
import WeatherConditions from "../../components/analytics-hub-day/group-conditions/weatherConditions.vue";
import HoleStats from "../../components/analytics-hub-day/hole-stats/holeStats.vue";
import SideBar from "../../components/main-menu/SideBar.vue";
import Calendar from "../../components/analytics-hub-day/calendar.vue";
import { todaysDate } from "@/utils/helpers";
import { reactive } from "vue";
import { mapGetters } from 'vuex'

export default {
    // auth: false,
    head: {
        title: "Tagmarshal Analytics Hub",
    },
    async mounted() {
        this.getSetup()
        this.getDayAnalytics()
        this.setDefaultValues()
        this.enableModelValues == false;
    },
    watch: {
        getDayTrackmapPagePayload: {
            handler(newValue) {
                if (newValue) {
                    const url = `/trackmap/${newValue}`
                    this.navigateToTrackmap(url)
                }
            },
        },
        getDayDetailPagePayload: {
            handler(newValue) {
                if (newValue) {
                    // const url = `/analyticshub/${newValue}`
                    this.navigateToDetailPage(newValue)
                }
            },
        },
    },
    computed: {
        ...mapGetters('analyticsDay', ['getDayTrackmapPagePayload', 'getDayDetailPagePayload']),
        isGenerateButtonDisabled() {
            return !(this.hasDropdownChanged || this.reportDateSelected)
        },
    },
    data() {
        return {
            enableModelValues : false,
            roundLength: [
                { value: '18 Holes', label: '18 Holes' },
                { value: '9 Holes', label: '9 Holes' },
                { value: 'All', label: 'All' }
            ],
            roundLengthDefault: '',
            holeCombinations: [],
            holeComboDefault: '',
            startHole: [],
            startHoleDefault:'',
            groupSize: [
                {value: 'All',label: 'All'}, 
                {value: 'Single',label: 'Single'}, 
                {value: '2 Players',label: '2 Players'}, 
                {value: '3 Players',label: '3 Players'}, 
                {value: '4 Players',label: '4 Players'},
                {value: '5 Players',label: '5 Players'},
                {value: '6 Players',label: '6 Players'}
            ],
            groupSizeDefault: '',
            hasDropdownChanged: false,
            defaultDate: {
                startDate: '',
                endDate: '',
            },
            reportDate: {
                startDate: '',
                endDate: '',
            },
            initialValues: {
                roundLengthDefault: '18 Holes',
                holeComboDefault: 'All',
                startHoleDefault: 'All',
                groupSizeDefault: 'All',
            },
            searchOption: "",
            showCreditCard: true,
            isShow: false,
            urlDate: '',
            isLoading: false,
            isDisabled: true,
        }

    },


    methods: {
        checkDropdownChanges() {
        this.hasDropdownChanged =
            this.roundLengthDefault !== this.initialValues.roundLengthDefault ||
            this.holeComboDefault !== this.initialValues.holeComboDefault ||
            this.startHoleDefault !== this.initialValues.startHoleDefault ||
            this.groupSizeDefault !== this.initialValues.groupSizeDefault;
             this.enableModelValues = true;
        },
        handleReportDate(data) {
            this.reportDate = data
            this.hasDropdownChanged = true
            this.getDayAnalytics()
        },
        //------------------------GET SETUP------------------------
        async getSetup() {
            try {
                let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/analyticshub/setup`)
                this.holeCombinations = res.holeCombinations
                this.startHole = res.startHole
            } catch (err) {}
        },
              //------------------------UTILITY METHODS FOR API PARAMS------------------------
        mapRoundLength(value) {
            switch (value) {
                case '18 Holes':
                    return '18'
                case '9 Holes':
                    return '9'
                case 'All':
                    return ''
                default:
                    return ''
            }
        },
        mapHoleCombinations(value) {
            switch (value) {
                case 'Hole 1 - 9':
                    return [1,9]
                case 'Hole 1 - 18':
                    return [1,18]
                case 'Hole 10 - 9':
                    return [10,9]
                case 'Hole 10 - 18':
                    return [10,18]
                case 'All':
                    return ''
                default:
                    return []
            }
        },
        mapGroupSize(value) {
            switch (value) {
                case 'Single':
                    return 1 
                case '2 Players':
                    return 2
                case '3 Players':
                    return 3
                case '4 Players':
                    return 4
                case '5 Players':
                    return 5
                case '6 Players':
                    return 6
                case 'All':
                    return ''
                default:
                    return ''
            }
        },
        async getDayAnalytics() {
            this.isLoading = true
            let startDate, endDate;    
            if (this.reportDate && this.reportDate.startDate && this.reportDate.endDate) {
                startDate = this.reportDate.startDate
                endDate = this.reportDate.endDate
            } else {
                const urlParams = new URLSearchParams(window.location.search)
                const currentPath = window.location.pathname
                const pathParts = currentPath.split('/')
                const dateParam = pathParts[pathParts.length - 1]
                startDate = dateParam
                endDate = dateParam
            }

            var roundLengthParam;
            var holeCombinationParam;
            var startHoleParam
            var groupSizeParam

            if(this.enableModelValues == true){
                roundLengthParam = this.mapRoundLength(this.roundLengthDefault)
                holeCombinationParam = this.mapHoleCombinations(this.holeComboDefault)
                startHoleParam = this.startHoleDefault
                groupSizeParam = this.mapGroupSize(this.groupSizeDefault)
            }else{
                  var urlParams = new URLSearchParams(window.location.search)
                 roundLengthParam = urlParams.get('roundLength')
                 holeCombinationParam = urlParams.get('holeCombination')
                 startHoleParam = urlParams.get('startHole')
                groupSizeParam = urlParams.get('groupSize')

            }
            const payload = {
                from: startDate,
                to: endDate,
                roundLength: roundLengthParam,
                holeCombination: holeCombinationParam.length ? JSON.stringify(holeCombinationParam) : "",
                startHole: startHoleParam,
                groupSize: groupSizeParam
            }
            try {
                await this.$store.dispatch('analyticsDay/getDayAnalytics', payload)
            } catch (error) {
                console.error('Error dispatching getDayAnalytics:', error)
            }finally {
                this.isLoading = false
            }
        },
        setDefaultValues(){
            const urlParams = new URLSearchParams(window.location.search)
            const currentPath = window.location.pathname
            const pathParts = currentPath.split('/')
            const dateParam = pathParts[pathParts.length - 1]
            const roundLengthParam = urlParams.get('roundLength')
            const holeCombinationParam = urlParams.get('holeCombination')
            const startHoleParam = urlParams.get('startHole')
            const groupSizeParam = urlParams.get('groupSize')

            this.urlDate = dateParam
            const roundLengthOptions = {
                '18': '18 Holes',
                '9': '9 Holes'
            }
            const holeCombinationOptions = {
                '[1,9]': 'Hole 1 - 9',
                '[1,18]': 'Hole 1 - 18',
                '[10,9]': 'Hole 10 - 9',
                '[10,18]': 'Hole 10 - 18',
            }
            const startHoleOptions = {
                '2': 'Hole 1',
                '30': 'Hole 10',
            }
            const groupSizeOptions = {
                '1': 'Single',
                '2': '2 Players',
                '3': '3 Players',
                '4': '4 Players',
                '5': '5 Players',
                '6': '6 Players',
            }
            this.roundLengthDefault = roundLengthOptions[roundLengthParam] || 'All'
            this.holeComboDefault = holeCombinationOptions[holeCombinationParam] || 'All'
            this.startHoleDefault = startHoleOptions[startHoleParam] || 'All'
            this.groupSizeDefault = groupSizeOptions[groupSizeParam] || 'All'
        },
        navigateToTrackmap(url) {
            window.open(url, '_blank')
        },
        navigateToDetailPage(newValue) {
            const baseUrl = '/analyticshub'
            const queryParams = new URLSearchParams(this.newPayload).toString()
            const url = `${baseUrl}/${newValue}?${queryParams}`
            window.open(url, '_blank')
        },
    },
    components: {
        HeaderTee,
        Calendar,
        SideBar,
        GroupTracked,
        WeatherConditions,
        AverageRound,
        PlayerGroupPerformance,
        CourseInteractions,
        paceDistribution,
        HoleStats
    },
};
</script>

<style scoped>
.refresh {
    width: 15px;
    height: 15px;
}
.no_padding {
    padding-right: 0 !important;
    padding-left: 0 !important;
}
.bg-analytics-card{
    background-color: #222 !important;
}
.card-player button {
    width: 100%;
    height: 30px;
    text-align: start;
    padding-left: 10px;
    display: flex;
    align-items: center;
    border: none !important;
}

.card-player button img {
    padding-right: 10px;
}

.btn-generate button {
    height: 32px;
    width: 100%;
}

.analytical-options {
    color: #FFF;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 100%; 
    padding-bottom: 5px;
}
::v-deep .mobile-header input.el-input__inner {
    background: #4A4A4A !important;
}
.btn-export {
    width: 100%;
    color: #89BF40;
    display: flex;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    text-align: center;
    height: 32px;
    align-items: center;
    justify-content: center;
}

.btn-upload {
    display: flex !important;
    align-items: center !important;
    text-align: center;
    font-family: Roboto;
    font-size: 14px;
    width: 100%;
    font-style: normal;
    font-weight: 400;
}

.analytical-heading {
    height: 32px;
    display: flex;
    align-items: center;
}

.analytical-heading p {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    /* 24px */
    text-transform: uppercase;
    margin-bottom: 0px;
}

.btn-upload:hover {
    display: flex !important;
    align-items: center !important;
    text-align: center;
    font-family: Roboto;
    width: 100%;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
}

.caddie-player-row {
    align-items: center;
    display: flex;
    padding: 0px 0px 18px 0px;
    justify-content: space-between;
}

.player-report-heading>p {
    color: #fff;

    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    /* 24px */
    text-transform: uppercase;
}

::v-deep .el-input {
    top: auto !important;
}

.card-header {
    color: #fff;

    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    text-transform: capitalize;
}
@media only screen and (min-width: 350px) and (max-width: 991px) {
.mobile-header{
    width: 100% !important;
}
.column-header-responsive{
    width: 100% !important;
    flex-direction: column !important;
}

::v-deep .mobile-header .el-select{
    width: 100% !important;
}

.item-buttons-mobile{
    width: 100% !important;
    flex-direction: column !important;
}
}

@media only screen and (min-width: 992px) and (max-width: 1200px) {
.mobile-header{
    width: 100% !important;
}


::v-deep .mobile-header .el-select{
    width: 100% !important;
}

.item-buttons-mobile{
    width: 100% !important;
    flex-direction: column !important;
}
}
@media only screen and (min-width: 350px) and (max-width: 1199px) {
    .player-heading-csv {
        padding-bottom: 10px;
    }

    .player-heading {
        padding-bottom: 10px;
    }

    .caddie-player-row {
        align-items: center;
        display: flex;
        padding: 0px 0px 18px 0px;
        justify-content: flex-end;
        flex-direction: column;
    }
}
</style>