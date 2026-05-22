<template>
    <div class="hole-stats-main w-100">
    <p class="item-title-stats"> Hole Stats:</p>
    <div class="p-2 mobile-tracked d-flex">
        <div class="items-wrap-graph">
            <div class="d-flex set-wrap-graph">
                <el-row class="w-100 d-flex flex-column">
                    <el-col :span="24" class="mb-2">
                        <div class="grd-content bg-dark-tracked p-2">
                            <div class="group-track-holes">
                                <span class="tracked-line" :style="{ backgroundColor: tees?.color }"></span>
                                <div>
                                    <p class="m-0 number-track-holes">Tees Avg</p>
                                    <p class="m-0 holes-track-number">
                                        {{ tees?.value }}<span class="mins-avg-holestats">min</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="24" class="mb-2">
                        <div class="grd-content bg-dark-tracked p-2">
                            <div class="group-track-holes">
                                <span class="tracked-line" :style="{ backgroundColor: fairway?.color }"></span>
                                <div>
                                    <p class="m-0 number-track-holes">Fairways Avg</p>
                                    <p class="m-0 holes-track-number">
                                        {{ fairway?.value }}<span class="mins-avg-holestats">min</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="24">
                        <div class="grd-content bg-dark-tracked p-2">
                            <div class="group-track-holes">
                                <span class="tracked-line" :style="{ backgroundColor: green?.color }"></span>
                                <div>
                                    <p class="m-0 number-track-holes">Greens Avg</p>
                                    <p class="m-0 holes-track-number">
                                        {{ green?.value }}<span class="mins-avg-holestats">min</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div class="mobile-overflow-chart w-100">
            <el-row class="mb-2">
                <el-col :span="24" class="w-100">
                    <div class="stats-options">
                        <div class="flex-wrap-playgroup mb-3">
                            <div class="text-white starter-wrap">AVG PACE</div>
                            <div v-for="(hole, index) in holeStats" :key="index" class="text-white starter-wrapper">
                                <span :style="{ color: hole.color }">
                                    {{ hole.avgPace }}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="mobile-chart-overflow">
                        <holeStatsChart :holeStats="holeStats" />
                    </div>

                    <!-- <div class="mobile-chart-overflow text-center">
                        <img src="../../assests/icons/loading-green.svg" alt="" class="loader-size">
                    </div> -->
                    <div>
                        <div class="flex-wrap-course">
                            <!-- <div class="text-white starter-wrap-course">
                                <span style="width: 35px;"></span>
                                <div style="width: 100%; display: flex; justify-content: space-around;">
                                    <span>headways</span>
                                    <span>golf course</span>
                                </div>

                            </div> -->
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
</div>
</template>

<script>
import holeStatsChart from "./HoleStatsChart.vue";

export default {
    components: {
        holeStatsChart,
    },
    data() {
        return {
            csvData: [],
            isMobile: window.innerWidth < 1200,
            averagePerSection: null,
            holeStats: [],
            holesOnPace: 0,
            totalHoles: 0,
        };
    },
    mounted() {
        this.getHoleStats()
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.checkScreenSize);
    },
    computed: {
        holeStats() {
            return this.averagePerSection ? this.averagePerSection : 'N/A';
        },
        tees() {
            return this.averagePerSection?.tee || { value: 'N/A', color: '#000' };
        },
        fairway() {
            return this.averagePerSection?.fairway || { value: 'N/A', color: '#000' };
        },
        green() {
            return this.averagePerSection?.green || { value: 'N/A', color: '#000' };
        },
    },

    methods: {
        async getHoleStats() {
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
            )}/analyticshub/holeStats`
            try {
                const response = await this.$axios.$get(url, { params: payload })
                this.averagePerSection = response.avgPerSection;
                this.holeStats = response.data
            } catch (error) {}
        },
    },
};
</script>

<style scoped>
.loader-size {
    width: 150px;
    height: 150px;
}
.item-title-stats{
    margin: 0;
    font-family: 'Barlow Condensed';
    font-weight: 600;
    font-size: 30px;
    padding-left: 10px;
    text-transform: uppercase;
}

.items-wrap-graph {
    display: flex;
    /* justify-content: space-around; */
}

.set-wrap-graph {
    width: 100% !important;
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

.stats-output {
    background-color: #222 !important;
}



.mins-avg-holestats {
    color: #FFF;
    font-family: 'Barlow Condensed';
    font-size: 22px;
    font-style: normal;
    font-weight: 400;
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

.tracked-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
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

.tracked-line {
    height: auto;
    width: 3px;
    margin-right: 7px;
    /* background: #89BF40; */
    border-radius: 10px;
}

.group-track-holes {
    display: flex
}

.number-tracked-edit {
    color: var(--Tag-Green, #89BF40);
    font-family: 'Barlow Condensed';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    cursor: pointer;
}

.flex-wrap-playgroup {
    display: flex;
    /* align-items: center; */
    justify-content: space-between;
    padding: 10px;
    border-radius: 4px;
    background: #2C2B2B;
}

.flex-wrap-course {
    display: flex;
    justify-content: space-between;
    padding: 4px;
    background: #2C2B2B;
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
    font-size: 16px;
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
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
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

.event-wrapper {
    width: 34px;
    text-align: center;
    border-right: 0.5px solid #4A4A4A;
}

.event-wrapper span {
    border-radius: 20px;
    background: var(--Tag-Yellow, #FFD700);
    color: #222;
    text-align: center;
    font-family: 'Barlow Condensed';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    padding: 2px;
}

.event-wrap {
    width: 92px;
    border-right: 0.5px solid #4A4A4A;
    display: flex;
    align-items: center;
    color: #FFF;
    justify-content: center;

    text-align: right;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}


.starter-wrapper {
    width: 35px;
    text-align: center;
}

.starter-wrapper span {
    /* color: var(--Tag-Green, #89BF40); */
    font-family: "Barlow Condensed";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
    padding: 2px;
}

.starter-wrap {
    width: 65px;
    border-right: 0.5px solid #4A4A4A;
    display: flex;
    align-items: center;
    color: #FFF;
    justify-content: center;
    text-align: right;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.starter-wrap-course {
    width: 100%;
    /* border-right: 0.5px solid #4A4A4A; */
    display: flex;
    align-items: center;
    color: #FFF;
    justify-content: center;
    text-align: right;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

::v-deep .highcharts-credits {
    visibility: hidden;
}

.flex-wrap-playgroup .event-wrapper:last-child {
    border-right: none !important;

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
    width: 175px;
    margin-right: 10px;

}

.group-weather-info {
    display: flex;
    flex-direction: column;
    padding-left: 10px;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
    .stats-options {
        width: 860px;

    }

    .mobile-overflow-chart {
        overflow: auto !important;
    }

}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked {
        margin-bottom: 10px !important;
    }

    .mobile-option {
        width: 100% !important;
    }

    .set-wrap-graph {
        width: 100% !important;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        justify-content: space-between;
    }
}
</style>