<template>
    <div class="p-2 mt-3 mobile-tracked">

        <div :class="wrapperClass" :style="wrapperStyle" v-if="getPlayingGroupPerformanceData !== null">
            <div class="items-wrap-graph-flex">


                <div class="d-flex mt-2">
                    {{ maxYLabelInSeconds }}
                    <span class="group-track-icon">
                        <img src="../../../assests/icons/caddie-performance.svg" />
                    </span>
                    <div class="group-weather-info">
                        <p class="m-0 number-weather-group">{{ groupPerformance.onPacePercentage }}% <span>/
                                {{ groupPerformance.onPaceGoalSettingPercentage }}%</span></p>
                        <p class="m-0 tag-track-group mt-1">playing group performance</p>
                    </div>
                </div>
                <div class="d-flex mt-2 ms-1 ms-3 items-mobile-accuracy">
                    <el-row class="item-accuracy-row">
                        <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                            <div class="grd-content bg-dark-tracked p-2">
                                <div class="group-track-holes">
                                    <p class="m-0 number-track-holes">Starter Accuracy</p>
                                    <p class="m-0 holes-track-number">{{ groupPerformance.starterAccuracy }}% <span
                                            class="track-option-values"> / 100%</span>
                                    </p>
                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                            <div class="grid-content bg-dark-tracked tracked-wrap p-2">
                                <div class="group-course-info">
                                    <p class="m-0 number-track-holes">Assigned</p>
                                    <p class="m-0 holes-track-number">{{ groupPerformance?.assigned?.assignedPercentage
                                        }}%
                                        <span class="track-option-values"> /
                                            {{ groupPerformance?.assigned?.goalPercentage }}%</span>
                                    </p>
                                </div>

                                <div class="group-course-info">
                                    <p class="m-0 number-tracked-edit">
                                        <nuxt-link to="/seasongoalsetting" class="number-tracked-edit"
                                            target="_blank">Edit</nuxt-link>
                                    </p>

                                </div>
                            </div>
                        </el-col>

                    </el-row>
                </div>


                <div class="d-flex mt-2 ms-4 items-mobile-accuracy">
                    <el-row class="item-accuracy-row">
                        <el-col :span="24">
                            <div class="grd-content bg-dark-tracked-group p-2">
                                <div class="group-tracked">
                                    <p class="m-0 number-track-holes">Groups Tracked</p>
                                    <p class="m-0 holes-track-number">{{ groupPerformance.groupsTracked }}</p>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>

                <div class="d-flex mt-2 ms-4 items-mobile-accuracy">
                    <el-row class="item-accuracy-row">
                        <el-col :span="12">
                            <div class="grd-content bg-dark-tracked-group me-3 p-2">
                                <div class="group-tracked-round">
                                    <span class="span-tracked-group"
                                        :style="{ background: groupPerformance?.avgRoundTime?.color }" />
                                    <div>
                                        <p class="m-0 number-track-holes">Avg Round Time</p>
                                        <p class="m-0 holes-track-number">{{ groupPerformance?.avgRoundTime?.value }}
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </el-col>

                        <el-col :span="12">
                            <div class="grd-content bg-dark-tracked-time p-2">
                                <div class="group-tracked-round">
                                    <span class="span-tracked-group" style="background-color: #197C9A" />
                                    <div>
                                        <p class="m-0 number-track-holes">Goal Time</p>
                                        <p class="m-0 holes-track-number">{{ groupPerformance.avgGoalTime }}</p>
                                    </div>

                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>


                <div class="d-flex mt-2 items-mobile-accuracy">
                    <div v-show="showMessages" class="item-accuracy-row">
                        <el-row class="mobile-messages-items item-accuracy-row ">
                            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                                <!-- <p style="color: aquamarine;">{{ getEventsById }}</p>  -->
                                <div class="grd-content bg-dark-messages event-card p-2" v-if="combinedEvents.twoWayMessages">
                                    <div class="group-tracked-round">
                                        <span class="span-tracked-group" style="background: #89BF40;" />
                                        <div class="flex-item-messages">
                                            <p class="m-0 number-track-holes">2Way messages <span>{{
                                                combinedEvents.twoWayMessages }}</span></p>
                                        </div>

                                    </div>
                                </div>
                            </el-col>

                            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                                <div class="grd-content bg-dark-messages event-card p-2" v-if="combinedEvents.interactions">
                                    <div class="group-tracked-round">
                                        <span class="span-tracked-group" style="background: #89BF40;" />
                                        <div class="flex-item-messages">
                                            <p class="m-0 number-track-holes">Interactions <span>{{
                                                combinedEvents.interactions }}</span></p>
                                        </div>

                                    </div>
                                </div>
                            </el-col>

                            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                                <div class="grd-content bg-dark-messages event-card p-2" v-if="combinedEvents.problemGroups || combinedEvents.paceDisruptors">
                                    <div class="group-tracked-round">
                                        <span class="span-tracked-group-problem" />
                                        <div class="flex-item-messages">
                                            <p class="m-0 number-track-holes">Pace Disruptors <span>{{
                                                combinedEvents.problemGroups || combinedEvents.paceDisruptors }}</span></p>
                                        </div>

                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                    </div>

                </div>
            </div>
            <div class="item-export-option me-2">
                <el-dropdown :hide-on-click="true" trigger="hover">
                    <span class="el-dropdown-link">
                        <img src="../../../assests/icons/export-chart-icon.svg" alt="">
                    </span>
                    <el-dropdown-menu slot="dropdown" class="condition-dropdown">
                        <el-dropdown-item><span @click="downloadCsv">Download .csv</span></el-dropdown-item>
                        <el-dropdown-item v-if="isMobile"><span @click="handleScreenCapturePerformance">Download
                                .jpg</span></el-dropdown-item>
                        <el-dropdown-item v-else> <span @click.prevent="captureAndDownloadScreenshot">Download
                                .jpg</span>
                        </el-dropdown-item>
                        <el-dropdown-item> <span @click="handleFullscreenGroup">Full Screen</span>
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>

            </div>
        </div>
        <VueJsonToCsv :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]"
            csv-title="Playing Group Performance" :labels="{
                StartHole: { title: 'Teetime Bracket' },
                Tag: { title: 'Groups Tracked' },
                StartTime: { title: 'Average RoundTime' },
                RoundTime: { title: 'Average GoalTime' },
                GoalTime: { title: 'Average GoalTime' },
                Interactions: { title: 'Average GoalTime' },
                ProblemGroup: { title: 'Average GoalTime' },
                PaceClassification: { title: 'Average GoalTime' },
                Player1: { title: ' Player 1' },
                Player2: { title: ' Player 2' },
                Player3: { title: ' Player 3' },
                Player4: { title: ' Player 4' },
                Player5: { title: ' Player 5' },
                Player6: { title: 'Player 6' },
                Caddie1: { title: 'Caddie 1' },
                Caddie2: { title: 'Caddie 2' },
                Caddie3: { title: 'Caddie 3' },
                Caddie4: { title: 'Caddie 4' },
                PlayerType: { title: 'Player Type' },
                Gender: { title: 'Gender' },
                Handicap: { title: 'Handicap' },
            }" @success="(val) => handleSuccess(val)" @error="(val) => handleError(val)">
            <button ref="downloadCSV" class="interaction-csv d-none" type="file">
                <img src="~@/assests/icons/upload-csv.svg" alt="" />
                Hidden Export CSV
            </button>
        </VueJsonToCsv>

        <div class="my-3 mobile-chart-overflow">
            <el-row class="mb-2">
                <el-col :span="24">
                    <div>
                        <div class="flex-wrap-playgroup mb-3">
                            <div class="text-white event-wrap">Events</div>
                            <div v-for="(count, index) in eventsCountArray" :key="index"
                                class="text-white event-wrapper"
                                @mouseover="count !== 0 && handleMouseOver(index, getDates[index], getRoundId[index])"
                                @mouseleave="count !== 0 && handleMouseLeave()">
                                <div class="count-value" :class="{ 'active-count-value': hoveredIndex === index }"
                                    v-if="count !== 0">
                                    <span>{{ count }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mobile-chart-overflow-chart" v-if="getPlayingGroupPerformanceData !== null">
                        <playerPerformanceChart />
                    </div>
                    <div class="mobile-chart-overflow-chart text-center" v-else>
                        <img src="../../../assests/icons/loading-green.svg" alt="" class="loader-size">
                    </div>

                    <!-- <div>
                        <div class="flex-wrap-playgroup mt-3">
                            <div class="text-white starter-wrap">Starter</div>
                            <div v-for="(item, index) in getStarterAccuracyData" :key="index" class="starter-wrapper"
                                :style="{ color: item.color }">
                                <span>{{ item.value != 0 ? item.value : ' ' }}</span>
                            </div>
                        </div>
                    </div> -->


                    <div>
                        <div class="flex-wrap-playgroup mb-3">
                            <div class="text-white event-wrap">Starter</div>
                            <div v-for="(item, index) in getStarterAccuracyData"
                                class="text-white starter-item-wrapper">
                                <div class="count-value" v-if="item.value != 0" :style="{ color: item.color }">
                                    <span>{{ item.value != 0 ? item.value : ' ' }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import playerPerformanceChart from "./playerPerformanceChart.vue";
import { mapActions, mapGetters } from 'vuex';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

export default {
    data() {
        return {
            csvData: [],
            showMessages: false,
            currentIndex: '',
            currentId: '',
            isMobile: window.innerWidth < 1200,
            hoveredIndex: null,
        };
    },
    mounted() {
        this.checkScreenSize();
        window.addEventListener('resize', this.checkScreenSize)
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.checkScreenSize)
    },
    computed: {
        wrapperClass() {
            return {
                'mt-2 d-flex items-wrap-graph justify-content-between align-items-start': true,
                'hovered-index': this.hoveredIndex !== null,
                'hovered-not-index': this.hoveredIndex === null
            };
        },
        // wrapperStyle() {
        //     if (window.innerWidth <= 1200 && this.hoveredIndex !== null) {
        //         return {
        //             height: '600px',
        //         };
        //     } else {
        //         return {
        //             height: '100px',
        //         };
        //     }
        // },
        ...mapGetters('analytics', ['getPlayingGroupPerformanceData', 'getGroupPerformanceEventsById', 'getGroupPerformanceEventsByDate', 'getPayload']),
        groupPerformance() {
            return this.getPlayingGroupPerformanceData ? this.getPlayingGroupPerformanceData : 'N/A'
        },
        eventsCountArray() {
            if (this.getPlayingGroupPerformanceData !== null) {
                return this.getPlayingGroupPerformanceData.data.map(item => item.eventsCount)
            }
        },
        getStarterAccuracyData() {
            if (this.getPlayingGroupPerformanceData !== null) {
                var starter = this.getPlayingGroupPerformanceData.data.map(item => ({
                    value: item.starterAccuracy ? item.starterAccuracy.value : 0,
                    color: item.starterAccuracy ? item.starterAccuracy.color : '#000000',
                }));
                // console.log('starter', starter);
                return starter
            }
        },
        getRoundId() {
            if (this.getPlayingGroupPerformanceData !== null && Array.isArray(this.getPlayingGroupPerformanceData.data)) {
                return this.getPlayingGroupPerformanceData.data.map(item => item.id || null)
            } else {
                return []
            }
        },
        getDates() {
            if (this.getPlayingGroupPerformanceData !== null) {
                return this.getPlayingGroupPerformanceData.data.map(item => item.date)
            }
        },
        getEventsByDate() {
            if (this.getGroupPerformanceEventsByDate !== null) {
                const currentDate = this.currentIndex
                const eventData = this.getGroupPerformanceEventsByDate.find(event => event.date === currentDate)
                return eventData ? {
                    twoWayMessages: eventData.twoWay ?? 'N/A',
                    interactions: eventData.interactions ?? 'N/A',
                    problemGroups: eventData.problemGroups ?? 'N/A',
                } : {
                    twoWayMessages: 'N/A',
                    interactions: 'N/A',
                    problemGroups: 'N/A',
                }
            }
        },
        getEventsById() {
            if (this.getGroupPerformanceEventsById !== null) {
                const currentIdIndex = this.currentId
                const eventData = this.getGroupPerformanceEventsById.find(event => event.id === currentIdIndex)
                return eventData ? {
                    twoWayMessages: eventData.twoWay ?? 'N/A',
                    interactions: eventData.interactions ?? 'N/A',
                    problemGroup: eventData.problemGroup ?? 'N/A',
                } : {
                    twoWayMessages: 'N/A',
                    interactions: 'N/A',
                    problemGroup: 'N/A',
                }
            }
        },
        combinedEvents() {
            const dateEvents = this.getEventsByDate
            const idEvents = this.getEventsById
            return {
                twoWayMessages: dateEvents.twoWayMessages !== 'N/A' ? dateEvents.twoWayMessages : idEvents.twoWayMessages,
                interactions: dateEvents.interactions !== 'N/A' ? dateEvents.interactions : idEvents.interactions,
                problemGroups: dateEvents.problemGroups !== 'N/A' ? dateEvents.problemGroups : idEvents.problemGroup,
            }
        },
        goalTimeArray() {
            if (this.getPlayingGroupPerformanceData !== null) {
                return this.getPlayingGroupPerformanceData.data.map(item => item.goalTime)
            }
        },
        roundTimeArray() {
            if (this.getPlayingGroupPerformanceData !== null) {
                const timeData = this.getPlayingGroupPerformanceData.data.map(item => [item.roundTime])
                const preparedData = timeData.map(function (point) {
                    const timeStr = '1970-01-01T' + point[0] + 'Z'
                    return [new Date(timeStr).getTime(), new Date(timeStr).getTime()]
                });
                return preparedData
            }
        },
        colorArray() {
            if (this.getPlayingGroupPerformanceData !== null) {
                return this.getPlayingGroupPerformanceData.data.map(item => item.color)
            }
        },
        timeOrDayArray() {
            if (this.getPlayingGroupPerformanceData !== null) {
                return this.getPlayingGroupPerformanceData.data.map(item => item.timeOrDay)
            }
        },
    },
    methods: {
        handleFullscreenGroup() {
            this.$root.$emit('handleFullscreenGroup')
        },
        checkScreenSize() {
            this.isMobile = window.innerWidth < 1200
        },
        handleScreenCapturePerformance() {
            this.$root.$emit('handleScreenCapturePerformance')
        },
        ...mapActions('analytics', ['fetchPlayingGroupPerformanceEventsByRoundDate', 'fetchPlayingGroupPerformanceDayEvents']),
        async getEvents(date, id) {

            this.currentIndex = date
            this.currentId = id
            try {
                const existingDateEvent = this.getGroupPerformanceEventsByDate.find(event => event.date === date)
                const existingIdEvent = this.getGroupPerformanceEventsById.find(event => event.id === id)

                if (existingDateEvent || existingIdEvent) {
                    console.log('Event already exists for date/id:', date, id)
                    this.showMessages = true
                    return
                }

                if (id) {
                    await this.$store.dispatch('analytics/fetchPlayingGroupPerformanceDayEvents', id)
                } else {

                    await this.$store.dispatch('analytics/fetchPlayingGroupPerformanceEventsByRoundDate', date)
                }
                this.showMessages = true
            } catch (error) {
                console.error('Error fetching events:', error)
            }
        },
        handleMouseOver(index, date, id) {
            this.hoveredIndex = index
            this.getEvents(date, id)
        },
        handleMouseLeave() {
            this.hoveredIndex = null
            this.showMessages = false
        },
        async captureAndDownloadScreenshot() {
            const element = document.querySelector('.group-output')
            const originalHeight = element.scrollHeight
            element.style.height = `${originalHeight}px`
            const canvas = await html2canvas(element, { scrollY: -window.scrollY })
            element.style.height = `${originalHeight}px`

            canvas.toBlob(blob => {
                saveAs(blob, 'group-output.jpg')
            }, 'image/jpeg')
        },
        async downloadCsv() {
            console.log('payload', this.getPayload)
            this.$vToastify.success('Downloading… Your download will start soon')
            const payload = this.getPayload
            const payloadWithExportAction = {
                ...payload,
                action: 'export'
            }
            console.log('payloadWithExportAction', payloadWithExportAction)
            const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/analyticshub/playingGroupPerformance`
            const response = await this.$axios.get(url, { params: payloadWithExportAction })
            this.csvData = this.parseCSV(response.data)
            setTimeout(() => {
                this.$refs.downloadCSV.click()
            }, 1000)
        },
        parseCSV(csvString) {
            // Split the CSV string into rows
            const rows = csvString.trim().split('\n')
            // Extract headers from the first row and remove spaces
            const headers = rows.shift().split(',').map(header => header.trim().replace(/\s+/g, ''))
            // Initialize an array to store the result objects
            const result = []
            // Process each row
            rows.forEach(row => {
                // Split each row into values
                const values = row.split(',')
                // Create an object with headers as keys and values as values
                const obj = {}
                headers.forEach((header, index) => {
                    obj[header] = values[index] ? values[index].trim() : ''
                });
                // Push the object to the result array
                result.push(obj)
            })
            return result
        },
        handleSuccess(val) {
            console.log("successData", val);
        },
        handleError(val) { },
    },
    components: {
        playerPerformanceChart,
        VueJsonToCsv
    },
};
</script>

<style scoped>
/* .event-card {
    margin-right: 100px;
} */
.items-mobile-accuracy {
    margin-left: 30px;
}
.loader-size {
    width: 250px;
    height: 250px;
}

.condition-dropdown {
    background-color: #222 !important;
    border: none;

}

.items-wrap-graph {
    height: 70px !important;
}

.items-wrap-graph-flex {
    display: flex !important;
}

.condition-dropdown span {
    font-family: Roboto;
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

.group-output {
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

.tracked-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.flex-item-messages {
    display: flex;
    align-items: center;
}

.track-option-values {
    color: #6D6D6D;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
}

.count-value {
    height: -webkit-fill-available;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 20px;
    /* opacity: 0.5; */
    /* background: #ffd700a3; */
}

.active-count-value {
    height: -webkit-fill-available;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 20px;
    /* opacity: 0.5; */
    background: #ffd700a3;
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

.group-tracked-round {
    display: flex;
}

.span-tracked-group {
    width: 4px;
    /* background: #89BF40; */
    margin-right: 8px;
    border-radius: 4px;
}

.span-tracked-group-problem {
    width: 4px;
    background: #E93939;
    margin-right: 8px;
    border-radius: 4px;
}

.group-track-holes {
    border-right: 0.5px solid #4A4A4A;
}

.number-tracked-edit {
    color: var(--Tag-Green, #89BF40);
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    text-decoration: none;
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

@media only screen and (min-width: 722px) and (max-width: 1440px) {
    .flex-wrap-playgroup {
        margin-top: 50px;
    }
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

    font-family: Roboto;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
}

.group-player-wrap p>span {
    color: #FFF;
    font-family: Roboto;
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
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.group-size-text p {
    color: #FFF;

    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.holes-track-number {
    color: #FFF;
    font-family: Roboto;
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

.event-wrapper {
    width: 100%;
    text-align: center;
    border-right: 0.5px solid #4A4A4A;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    display: flex;
}
.starter-item-wrapper {
     /* width: 65px; */
     width: 100%;
    text-align: center;
    border-right: 0.5px solid #4A4A4A;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    display: flex;
}


.event-wrapper span {
    border-radius: 20px;
    background: var(--Tag-Yellow, #FFD700);
    color: #222;
    text-align: center;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    padding: 2px;
    width: 20px;
    height: 20px;
    position: absolute;
    align-items: center;
    justify-content: center;
}

.starter-item-wrapper span {
    border-radius: 20px;
    text-align: center;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    padding: 2px;
    width: 20px;
    height: 20px;
    position: absolute;
    align-items: center;
    justify-content: center;
}

.event-wrap {
    /* width: 65px; */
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
    padding-right: 24px
}



.starter-wrapper {
    width: 59px;
    text-align: left;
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

.items-wrap-graph {
    height: 70px !important;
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
    width: 150px;
}

.bg-dark-tracked-group {
    border-radius: 4px;
    background: #2C2B2B !important;
    width: 115px;
}

.bg-dark-tracked-time {
    border-radius: 4px;
    background: #2C2B2B !important;
    width: 100px;
    margin-left: 15px;
}

.bg-dark-messages {
    border-radius: 4px;
    background: #2C2B2B !important;
    width: 150px;
    margin-right: 100px;
}

.group-weather-info {
    display: flex;
    flex-direction: column;
    padding-left: 10px;
}

@media only screen and (min-width: 1201px) and (max-width: 1440px) {
    .mobile-messages-items {
        flex-direction: column;
        display: flex;
    }

}

@media only screen and (min-width: 350px) and (max-width: 991px) {


    .bg-dark-messages {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

}

@media only screen and (min-width: 769px) and (max-width: 1200px) {
    .bg-dark-tracked {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

    .items-wrap-graph {
        height: 380px !important;
    }

    .mobile-messages-items {
        /* flex-direction: column;.items-wrap-graph */
        display: contents;
    }

    .bg-dark-tracked-group {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

    .bg-dark-tracked-time {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

    .items-mobile-accuracy {
        width: 100% !important;
        margin-left: 0px !important;
    }

    .items-mobile-accuracy .item-accuracy-row {
        width: 100% !important;

    }

    .group-track-holes {
        border: none !important;
    }

    .group-track-holes {
        border: none !important;
    }

    .group-tracked-round {
        height: 58px !important;
    }

    .item-export-option {
        width: 100%;
        display: flex;
        justify-content: flex-end;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        /* height: 600px !important; */
        justify-content: space-between;
    }

    .hovered-not-index {
        height: 600px;
    }

    .hovered-index {
        height: 600px;
    }


    .items-wrap-graph-flex {
        flex-direction: column !important;
        width: 100%;
    }
}

@media only screen and (min-width: 350px) and (max-width: 768px) {
    .bg-dark-tracked {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

    .items-wrap-graph {
        height: 450px !important;
    }

    .mobile-messages-items {
        /* flex-direction: column;.items-wrap-graph */
        display: contents;
    }

    .bg-dark-tracked-group {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

    .bg-dark-tracked-time {
        width: 100% !important;
        height: 100% !important;
        margin-bottom: 5px !important;
    }

    .items-mobile-accuracy {
        width: 100% !important;
        margin-left: 0px !important;
    }

    .items-mobile-accuracy .item-accuracy-row {
        width: 100% !important;

    }

    .group-track-holes {
        border: none !important;
    }

    .group-track-holes {
        border: none !important;
    }

    .group-tracked-round {
        height: 58px !important;
    }

    .item-export-option {
        width: 100%;
        display: flex;
        justify-content: flex-end;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        /* height: 600px !important; */
        justify-content: space-between;
    }

    .hovered-not-index {
        height: 600px;
    }

    .hovered-index {
        height: 600px;
    }


    .items-wrap-graph-flex {
        flex-direction: column !important;
        width: 100%;
    }
}


@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked {
        margin-bottom: 10px !important;
    }

    .mobile-chart-overflow {
        overflow: auto !important;
        ;
    }

    .bg-dark-tracked-time {
        margin-left: 0px !important;
    }

    .flex-wrap-playgroup {
        width: 1070px !important;
    }

    .event-wrapper span {
        margin: 5px !important;
    }

    .event-wrap {
        padding-right: 25px !important;

    }
    .starter-item-wrapper {
        padding-right: 25px !important;

    }

    .starter-wrap {
        padding-right: 18px !important;
    }

    .starter-wrapper span {
        margin: 5px !important;
    }
}
</style>
