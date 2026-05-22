<template>
    <div class="avg-round-main w-100">
        <div class="d-flex justify-content-between">
            <p class="item-title-round"> ROUND TIMES:</p>
            <p class="pace">{{ isOnPace ? 'On Pace' : 'Slow' }} 
                <img v-if="isOnPace" src="~@/assests/img/badge-tick.png" alt="" height="20" width="20">
            </p>
        </div>
        <div v-if="isLoading" class="mobile-chart-overflow text-center">
            <img src="@/assests/icons/loading-green.svg" alt="" class="loader-size">
        </div>
        <div v-if="!isLoading" class="my-3 p-2 mobile-tracked w-100 d-flex">
            <div class="items-wrap-graph h-100 item-avg-accuracy">
                <div class="d-flex set-wrap-graph">
                    <el-row class="w-100 d-flex flex-column justify-content-between">
                        <el-col :span="24">
                            <div class="grd-content bg-dark-tracked mb-2 p-2">
                                <div class="group-track-holes">
                                    <span class="average-round-stick" :style="{ background: barColor }" />
                                    <div>
                                        <p class="m-0 number-average-group">Daily Average</p>
                                        <p class="m-0 average-track-group mt-1">{{ formatHourMinute(response.avgRoundTime) ?? 'N/A' }}</p>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="24">
                            <div class="grd-content bg-dark-tracked p-2">
                                <div class="group-track-holes">
                                    <span class="average-round-stick" style="background-color: #197C9A" />
                                    <div>
                                        <p class="m-0 number-average-group">Goal Time</p>
                                        <p class="m-0 average-track-group mt-1">{{ formatHourMinute(response.avgGoalTime) ?? 'N/A' }}</p>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </div>

            <div class="item-graph-accuracy">
                <el-row class="mb-2">
                    <el-col :span="24" class="mobile-chart-overflow">
                        <averageRoundChart :averageRound="averageRound" />
                    </el-col>
                </el-row>
            </div>
        </div>
    </div>
</template>

<script>
import averageRoundChart from "./averageRoundChart.vue";

export default {
    components: {
        averageRoundChart,
    },
    props: {
        dailyInfo: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            averageRound: [],
            response: {},
            isLoading: false,
            showTeeTimeBracket: false,
            teeTimeBracket: '',
            currentGroupsTracked: null,
            currentRoundTime: null,
            currentGoalTime: null,
            isMobile: window.innerWidth < 1200,
            barColor: ''
        }
    },
    isOnPace() {
        const goalTimeSec = this.timeStringToSeconds(this.dailyInfo.goalTime);
        const dailyAverageSec = this.timeStringToSeconds(this.dailyInfo.dailyAverage);
        return goalTimeSec > dailyAverageSec;
    },
    mounted() {
        this.getAverageRoundTimeData()
    },
    methods: {
        onPace() {
            const goalTimeSec = this.timeStringToSeconds(this.dailyInfo.goalTime);
            const dailyAverageSec = this.timeStringToSeconds(this.dailyInfo.dailyAverage);
            return goalTimeSec > dailyAverageSec;
        },
        timeStringToSeconds(timeStr) {
            const [h, m, s] = timeStr.split(':').map(Number);
            return h * 3600 + m * 60 + s;
        },
        formatHourMinute(timeStr) {
            if (!timeStr) return '';
            const [h, m] = timeStr.split(':');
            return `${h}:${m}`;
        },
        async getAverageRoundTimeData() {
            this.isLoading = true;
            const date = new Date();
            const payload = {
                from: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
                to: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
                roundLength: '18',
                holeCombination: '',
                startHole: '',
                groupSize: ''
            }
            const url = `${this.$auth.$storage.getLocalStorage(
                "baseUrl"
            )}/analyticshub/avgroundtime`
            try {
                const response = await this.$axios.$get(url, { params: payload })
                this.averageRound = response.data
                this.response = response
            } catch (error) {}
            finally { this.isLoading = false; }
        },
        checkScreenSize() {
            this.isMobile = window.innerWidth < 1200;
        },
    },
};
</script>

<style scoped>
.loader-size {
    width: 100px;
    height: 100px;
}
.item-avg-accuracy{
    width: 20%;
}
.item-title-round{
    margin: 0;
    font-family: 'Barlow Condensed';
    font-weight: 600;
    font-size: 30px;
    padding-left: 10px;
    text-transform: uppercase;
}
.pace {
    top: 10px;
    right: 30px;
    position: relative;
    font-family: 'Barlow Condensed';
    font-weight: 500;
    font-size: 20px;
}
.item-graph-accuracy{
    width: 80%;
}
.set-wrap-graph{
    width: 95%;
}
.items-wrap-graph {
    display: flex;
    justify-content: space-between;
}
.group-track-holes{
    display: flex;
}

.condition-dropdown {
    background-color: #222 !important;
    border: none;

}

.condition-dropdown span {
    font-family: 'Barlow Condensed';
    font-size: 12px;
    font-style: normal;
    color: #FFF;
    font-weight: 400;
}

.condition-dropdown .el-dropdown-menu__item:hover {
    background-color: #89BF40 !important;

}

.condition-dropdown .el-dropdown-menu__item:focus {
    background-color: #89BF40 !important;

}

.round-output {
    background-color: #222 !important;
}

.group-track-icon {
    border-radius: 100%;
    background: #353535;
    /* padding: 10px; */
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.group-track-icon img {
    width: auto;
    height: 20px;
}

.number-weather-group>span {
    color: #6D6D6D;

    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.average-round-stick {
    width: 3px;
    background: #89BF40;
    border-radius: 4px;
    margin-right: 8px;
}



.player-group-dot {
    width: 8px;
    height: 8px;
    display: flex;
    background: var(--Tag-Green, #89BF40);
    opacity: 0.4;
    border-radius: 100%;
    margin-right: 4px;
    margin-top: 5px;
}

.group-player-wrap {
    display: flex;
    /* align-items: center; */
}

.average-round-info {
    background: #2C2B2B;
    padding: 5px 10px;
    border-radius: 4px;
}

.number-average-group {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
}

.average-track-group {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 22px;
    font-style: normal;
    font-weight: 600;
}

.group-player-wrap p {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
}

.group-player-wrap p>span {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 12px;
    font-style: normal;
    font-weight: 700;

}

.number-weather-group {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.number-track-holes {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.group-size-text p {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.holes-track-number {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
}

.number-track-group {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.tag-track-group {
    color: #6D6D6D;

    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.bg-dark-tracked {
    border-radius: 4px;
    background: #2C2B2B !important;
}

.group-weather-info {
    display: flex;
    flex-direction: column;
    padding-left: 10px;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
    .mobile-chart-overflow {
        overflow: auto !important;
        ;
    }

}

@media only screen and (min-width: 350px) and (max-width: 685px) {
    .items-wrap-graph {
        flex-direction: column !important;
    }

    .mobile-accuracy {
        padding-right: 0px !important;
        margin-right: 0px !important;
        flex-direction: column;
        height: auto;
        justify-content: space-between;

    }

    .average-round-info {
        margin-right: 0px !important;
    }
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked {
        margin-bottom: 10px !important;
    }

    .mobile-option {
        text-align: right !important;
        width: 100% !important;
        padding-right: 10px !important;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        justify-content: space-between;
    }
}
</style>