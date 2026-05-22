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
                <el-row :gutter="10" class="caddie-player-row mt-4">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                        <div class="w-100 alignment-subhead-active">
                            <el-row class="mobile-header">
                                <div class="w-100 d-flex align-items-center column-header-responsive">
                                    <el-col :xs="24" :sm="24" :md="12" :lg="6" :xl="6" class="no_padding">
                                        <div class="grid-content bg-purple analytical-heading">
                                            <p>Analytics hub</p>
                                            <!-- {{ getDetailPagePayload }} -->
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
                                                    :label="item.name" :value="item.sections">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                    <el-col :xs="24" :sm="24" :md="12" :lg="4" :xl="4" class="no_padding me-2">
                                        <div class="grid-content bg-purple-light">
                                            <p class="m-0 analytical-options">Starting hole:</p>
                                            <el-select v-model="startHoleDefault" placeholder="Select" @change="checkDropdownChanges">
                                                <el-option v-for="item in startHole" :key="item.section"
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
                                    <Calendar @selected-date="handleReportDate" @default-date="handleDefualtDate"/>
                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="7" :xl="7" class="no_padding d-flex">
                            <div class="grid-content bg-purple-light btn-generate me-2">
                                <el-button
                                    type="success"
                                    :disabled="isGenerateButtonDisabled"
                                    :class="{ 'disabled-button': isGenerateButtonDisabled }"
                                    @click="getAllAnalytics">
                                    <img class="refresh" v-if="isLoading" src="../../assests/icons/refresh.gif" />
                                    <img v-else src="../../assests/icons/generate-analytics-hub.svg" /> Generate report</el-button>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="6" class="no_padding d-flex">
                            <div class="grid-content bg-purple-light" >
                                <span class="btn-export" :class="{ disabledExport: isDisabled }">Export Report</span>
                            </div>
                        </el-col>
                    </div>
                </el-row>
                <!-- End Sub-Head Analytics hub -->
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card rounded">
                            <GroupTracked  class="tacked-output rounded-card"/>
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                        <div class="grid-content bg-analytics-card rounded">
                            <AverageRound class="round-output rounded-card"/>
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card  rounded">
                            <WeatherConditions class="weather-output rounded-card" />
                        </div>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                        <div class="grid-content bg-analytics-card rounded">
                            <PlayerGroupPerformance  class="group-output rounded-card"/>
                        </div>
                    </el-col>
                </el-row>
                <el-row :gutter="20" class="my-3">
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card rounded">
                            <CourseInteractions class="course-output rounded-card"/>
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                        <div class="grid-content bg-analytics-card rounded">
                            <HoleStats class="stats-output rounded-card"/>
                        </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="6">
                        <div class="grid-content bg-analytics-card rounded">
                            <paceDistribution class="pace-output rounded-card"/>
                        </div>
                    </el-col>
                </el-row>
            </el-main>
        </el-container>
    </div>
</template>

<script>
import "../../assests/css/interactions.css";
import HeaderTee from "../../components/header/HeaderTee.vue";
import GroupTracked from "../../components/analytics-hub/group-tracked/groupTracked.vue";
import AverageRound from "../../components/analytics-hub/average-round-time/averageRound.vue";
import PlayerGroupPerformance from "../../components/analytics-hub/player-group-performance/playerGroupPerformance.vue";
import CourseInteractions from "../../components/analytics-hub/course-interactions/courseInteractions.vue";
import paceDistribution from "../../components/analytics-hub/pace-distribution/paceDistribution.vue";
import WeatherConditions from "../../components/analytics-hub/group-conditions/weatherConditions.vue";
import HoleStats from "../../components/analytics-hub/hole-stats/holeStats.vue";
import SideBar from "../../components/main-menu/SideBar.vue";
import Calendar from "../../components/analytics-hub/calendar.vue";
import { mapGetters } from 'vuex'

export default {
    head: {
        title: "Tagmarshal Analytics Hub",
    },
    data() {
        return {
            initiallyChanged: false,
            LocalData : true,
            roundLength: [
                { value: '18 Holes', label: '18 Holes' },
                { value: '9 Holes', label: '9 Holes' },
                { value: 'All', label: 'All' }
            ],
            roundLengthDefault: '18 Holes',
            holeCombinations: [],
            holeComboDefault: 'All',
            startHole: [],
            startHoleDefault:'All',
            groupSize: [
                {value: 'All',label: 'All'},
                {value: 'Single',label: 'Single'},
                {value: '2 Players',label: '2 Players'},
                {value: '3 Players',label: '3 Players'},
                {value: '4 Players',label: '4 Players'},
                {value: '5 Players',label: '5 Players'},
                {value: '6 Players',label: '6 Players'}
            ],
            groupSizeDefault: 'All',
            initialValues: {
                roundLengthDefault: '18 Holes',
                holeComboDefault: 'All',
                startHoleDefault: 'All',
                groupSizeDefault: 'All',
            },
            hasDropdownChanged: false,
            defaultDate: {
                startDate: '',
                endDate: '',
            },
            reportDate: {
                startDate: '',
                endDate: '',
            },
            searchOption: "",
            showCreditCard: true,
            isShow: false,
            newPayload: '',
            isLoading: false,
            isDisabled: true,
        }

    },
    watch: {
        getTrackmapPagePayload: {
            handler(newValue) {
                if (newValue) {
                    const url = `/trackmap/${newValue}`
                    this.navigateToTrackmap(url)
                }
            },
        },
        getDetailPagePayload: {
            handler(newValue) {
                if (newValue) {
                    this.navigateToDetailPage(newValue)
                }
            },
        },
    },
    mounted() {
        this.getSetup()
        const today = new Date()
        const formattedDate = today.toISOString().split('T')[0]
        this.defaultDate.startDate = formattedDate
        this.defaultDate.endDate = formattedDate
        this.getAllAnalytics()
        const vm = this
        window.onload = function() {
        if (performance.navigation.type === 1) {
            console.log("Page reloaded")
            vm.LocalData = false
            vm.isShow = true
            }
        }
        if(this.LocalData == false){
            this.$store.commit('mapDashboard/commitAllowLocalSidebarData',false)
        }
    },
    computed: {
        ...mapGetters('analytics', ['getTrackmapPagePayload', 'getDetailPagePayload']),
        reportDateSelected() {
            return this.reportDate.startDate && this.reportDate.endDate;
        },
        isGenerateButtonDisabled() {
            return !(this.hasDropdownChanged || this.reportDateSelected)
        },
    },

    methods: {
        checkDropdownChanges() {
            const hasChanged =
            this.roundLengthDefault !== this.initialValues.roundLengthDefault ||
            this.holeComboDefault !== this.initialValues.holeComboDefault ||
            this.startHoleDefault !== this.initialValues.startHoleDefault ||
            this.groupSizeDefault !== this.initialValues.groupSizeDefault;

            // Track if any dropdown has been changed initially
            if (hasChanged) {
                this.initiallyChanged = true;
            }

            // The button should only be disabled if initiallyChanged is false and no dropdown has been changed
            this.hasDropdownChanged = this.initiallyChanged;
        },
        handleReportDate(data) {
            this.reportDate = data;
        },
        handleDefualtDate(data) {
            this.defaultDate = data
        },
        navigateToTrackmap(url) {
            window.open(url, '_blank')
        },
        navigateToDetailPage(newValue) {
            if(this.newPayload.startHole == undefined || this.newPayload.startHole == 'All'){
                 this.newPayload.startHole = ''
            }
            const baseUrl = '/analyticshub'
            const queryParams = new URLSearchParams(this.newPayload).toString()
            const url = `${baseUrl}/${newValue}?${queryParams}`
            window.open(url, '_blank')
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
        mapStartingHole(value) {
            switch (value) {
                case 'Hole 1':
                    return '1'
                case 'Hole 10':
                    return '10'
                case 'All':
                    return ''
                default:
                    return ''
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
        //------------------------GET ALL ANALYTICS------------------------
        async getAllAnalytics() {
            this.isLoading = true
            const { startDate, endDate } = this.reportDate
            const roundLength = this.mapRoundLength(this.roundLengthDefault)
            const holeCombination = this.holeComboDefault === 'All' ? '' : this.holeComboDefault
            const startHole = this.startHoleDefault === 'All' ? '' : this.startHoleDefault
            const groupSize = this.mapGroupSize(this.groupSizeDefault)

            const payload = {
                from: startDate || this.defaultDate.startDate,
                to: endDate || this.defaultDate.endDate,
                roundLength,
                holeCombination: holeCombination?.length ? JSON.stringify(holeCombination) : "",
                startHole,
                groupSize
            }
            this.newPayload = payload
            try {
            await this.$store.dispatch('analytics/getAllAnalytics', payload)
            } catch (error) {
            console.error('Error dispatching getAllAnalytics:', error)
            }finally {
                this.isLoading = false
            }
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
}
</script>

<style scoped>

.refresh {
    width: 15px;
    height: 15px;
}
.disabled-button {
  background-color: grey !important;
  border-color: grey !important;
  color: white !important;
  padding: 0 15px !important;
}
.no_padding {
    padding-right: 0 !important;
    padding-left: 0 !important;
}
.bg-analytics-card{
    background-color: #222 !important;
}
.rounded-card{
    border-radius: 10px !important;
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
    padding: 0 15px !important;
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
    color: #6D6D6D;
    display: flex;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    text-align: center;
    height: 32px;
    align-items: center;
    justify-content: center;
    cursor: not-allowed !important;
}
.btn-export:focus, .btn-upload:hover {
    width: 100% !important;
    color: #FFF !important;
    background-color: #6D6D6D !important;
    border: 2px solid #6D6D6D !important;
    display: flex !important;
    font-family: Roboto !important;
    font-size: 14px !important;
    font-style: normal !important;
    font-weight: 400 !important;
    text-align: center !important;
    height: 32px !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: not-allowed !important;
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
