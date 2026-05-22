<template>
    <div class="player-report-profile">
        <!-- <p>hello</p> -->
        <!-- Player Report ProfileStarts -->
        <!-- {{ commonTeeTimes }} -->
        <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="grid-content bg-purple p-3">
                    <p class="heading-chart-wrap">Common Teetimes</p>
                    <div class="common-time">
                        <div class="common-time-bar w-auto gap-2">
                            <span class="common-time-title">
                                Most Common Teetime
                            </span>
                            <span class="common-time-value">
                                {{mostCommonTeetimes}}
                            </span>
                        </div>
                    </div>
                    <commonTeeTimeChart :commonTeeTimes="commonTeeTimes" :commonyAxisTeetimes="commonyAxisTeetimes"/>
                </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="grid-content bg-purple p-3">
                    <commonTeeTimeTable :commonTeeTimes="commonTeeTimes"/>
                </div>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import commonTeeTimeChart from '../player-profile/commonTeeTimeChart.vue'
import commonTeeTimeTable from '../player-profile/commonTeeTimeTable.vue'

export default {
    props:{
        mostCommonTeetimes: String,
        commonTeeTimes: {
            type: Array,
            default: null,
        },
        commonyAxisTeetimes: {
            type: Object,
            default: null,
        },
    },
    data() {
        return {

        }
    },
    mounted() {
        // this.getPlayerProfile()
    },
    beforeDestroy() {
    },
    computed: {
      
    },
    methods: {
        
    },
    components: {
        commonTeeTimeChart,
        commonTeeTimeTable
    }
}
</script>

<style scoped>
.heading-chart-wrap {
    border-bottom: 0.5px solid #4A4A4A;
    color: #FFF;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    margin: 0px 8px !important;
}

.common-time {
    display: flex;
    justify-content: flex-end;
    margin: 17px 7px 7px 0px;
}

.common-time-bar {
    border-radius: 4px;
    background: #2C2B2B;
    width: 226px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 5px;
}

.common-time-title {
    color: var(--Tag-Light-Gray, #ADADAD);
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.common-time-value {
    color: #FFF;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
}
</style>