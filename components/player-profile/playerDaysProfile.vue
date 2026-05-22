<template>
    <div class="player-report-profile">
        <!-- Player Report ProfileStarts -->
        <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="grid-content bg-purple p-3">
                    <p class="heading-chart-wrap">Common Days</p>
                    <div class="common-time">
                        <div class="common-time-bar">
                            <span class="common-time-title">
                                Most Common
                            </span>
                            <span class="common-time-value">
                                {{mostCommonDays}}
                            </span>
                        </div>
                    </div>
                    <commonDaysChart :commonDays="commonDays" :commonyAxisDays="commonyAxisDays"/>
                </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="grid-content bg-purple p-3">
                    <commonDaysTable :commonDays="commonDays"/>
                </div>
            </el-col>
        </el-row>



    </div>
</template>

<script>
import commonDaysChart from '../player-profile/commonDaysChart.vue'
import commonDaysTable from '../player-profile/commonDaysTable.vue'

export default {
    props:{
        mostCommonDays: String,
        commonDays: {
            type: Array,
            default: null,
        },
        commonyAxisDays: {
            type: Object,
            default: null,
        },
    },
    data() {
        return {

        }
    },
    mounted() {

    },
    beforeDestroy() {
    },
    computed: {
        displayData() {
            const start = (this.page - 1) * this.pageSize;
            return this.tableData.slice(start, start + this.pageSize);
        }
    },
    methods: {

    },
    components: {
        commonDaysChart,
        commonDaysTable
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