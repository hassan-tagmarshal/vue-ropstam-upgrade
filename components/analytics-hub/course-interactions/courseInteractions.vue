<template>
    <div class="p-2 mobile-tracked">

        <div class="items-wrap-graph">
            <div class="d-flex mt-2">
                <span class="group-track-icon">
                    <img src="../../../assests/icons/edit.svg" />
                </span>
                <div class="group-weather-info">
                    <p class="m-0 number-weather-group">{{ onCourseInteractions.interactions }} <span> /
                            {{ onCourseInteractions.goal }}</span> </p>
                    <p class="m-0 tag-track-group mt-1">on course interactions</p>
                </div>

            </div>
            <div class="text-white mt-2">
                <el-dropdown :hide-on-click="true" trigger="hover">
                    <span class="el-dropdown-link">
                        <img src="../../../assests/icons/export-chart-icon.svg" alt="">
                    </span>
                    <el-dropdown-menu slot="dropdown" class="condition-dropdown">
                        <el-dropdown-item> <span @click.prevent="captureAndDownloadScreenshot">Download .jpg</span>
                        </el-dropdown-item>

                    </el-dropdown-menu>
                </el-dropdown>

            </div>
        </div>
       
        <div>
            <el-row class="mb-2">
                <p class="m-0 heading-detail">Times</p>
                <el-col :span="12">
                    <div class="grd-content bg-dark-tracked p-2">
                        <div class="group-track-holes">
                            <p class="m-0 number-track-holes">Avg time to <span
                                    class="hole-track-bold">intervention</span></p>
                            <p class="m-0 holes-track-number">{{ times.avgInterventionTime }}</p>
                        </div>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="grid-content bg-dark-tracked p-2">
                        <div class="group-course-info">
                            <p class="m-0 number-track-holes">Avg time to <span
                                    class="hole-track-bold">correction</span></p>
                            <p class="m-0 holes-track-number">{{ times.avgCorrectionTime }}</p>
                        </div>
                    </div>
                </el-col>

            </el-row>
            <el-row class="mb-2">
                <p class="m-0 heading-detail">Interactions</p>
                <el-col :span="12">
                    <div class="grd-content bg-dark-tracked p-2">
                        <div class="group-track-holes">
                            <p class="m-0 number-track-holes">Interventions</p>

                            <p class="m-0 holes-track-number">{{Interactions?.interventions || '0'}}</p>
                        </div>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="grid-content bg-dark-tracked p-2">
                        <div class="group-course-info">
                            <p class="m-0 number-track-holes">Check Ins</p>
                            <p class="m-0 holes-track-number">{{Interactions['check-ins'] || '0'}}</p>
                        </div>
                    </div>
                </el-col>

            </el-row>

            <el-row class="mb-2">
                <p class="m-0 heading-detail">Interactions goals</p>
                <el-col :span="24">
                    <div class="grd-content bg-dark-tracked p-2">
                        <div class="group-course-info">
                            <p class="m-0 number-course-info">{{ problemGroups.addressed }} <span> /
                                    {{ problemGroups.total }}</span></p>
                        </div>
                        <div class="group-course-info">
                            <p class="m-0 number-track-holes d-flex justify-content-between">
                                Pace Disruptors addressed <span class="intervention-percentage">{{ percentage }}%</span>
                            </p>
                        </div>
                        <div class="group-course-info">
                            <el-progress class="progress-problem" :percentage="problemPercentage"
                                :show-text="false"></el-progress>
                        </div>
                    </div>
                </el-col>
            </el-row>

            <el-row class="mb-2">
                <el-col :span="24">
                    <div class="grd-content bg-dark-tracked p-2">
                        <div class="group-course-info">
                            <p class="m-0 number-course-info">{{ interventionSuccess.recovered || '0' }}% <span> /
                                    {{ interventionSuccess.goal || '0' }}%</span></p>
                        </div>
                        <div class="group-course-info">
                            <p class="m-0 number-track-holes d-flex justify-content-between">
                                Intervention success <span class="intervention-percentage">{{ interventionSuccess.recovered || '0'  }}%</span>
                            </p>
                        </div>
                        <div class="group-course-info">
                            <el-progress class="progress-success" :percentage="interventionPercentage"
                                :show-text="false"></el-progress>
                        </div>
                    </div>
                </el-col>
            </el-row>


            <el-row>
                <el-col :span="24">
                    <div class="grd-content grid-edit p-1">
                        <nuxt-link to="/seasongoalsetting" class="number-tracked-edit" target="_blank">Edit goals</nuxt-link>
                    </div>
                </el-col>
            </el-row>
        </div>


    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

export default {
    data() {
        return {
        }

    },

    watch: {

    },

    mounted() {

    },
    computed: {
        ...mapGetters('analytics', ['getOnCourseInteractionsData', 'getPayload']),

        onCourseInteractions() {
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData : 'N/A'
        },
        times() {
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData.times : 'N/A'
        },
        Interactions() {
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData.interactionTypes : 'N/A'
        },
        problemGroups() {
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData.interactionGoals.problemGroupsAddressed : 'N/A'
        },
        interventionSuccess() {
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData.interactionGoals.interventionSuccess : 'N/A'
        },
        problemPercentage() {
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData?.interactionGoals?.problemGroupsAddressed?.percentage : '0'
        },
        interventionPercentage(){
            return this.getOnCourseInteractionsData ? this.getOnCourseInteractionsData?.interactionGoals?.interventionSuccess?.goal : '0'
        },
        percentage() {
            return this.problemPercentage
        },

    },

    methods: {
        //---------------------- Method to map group save images format ----------------------
        async captureAndDownloadScreenshot() {
            const element = document.querySelector('.course-output');
            const originalHeight = element.scrollHeight;
            element.style.height = `${originalHeight}px`;
            const canvas = await html2canvas(element, { scrollY: -window.scrollY });
            element.style.height = `${originalHeight}px`;

            canvas.toBlob(blob => {
                saveAs(blob, 'course-output.jpg');
            }, 'image/jpeg');
        },
       
    },
    components: {
        
    },
};
</script>

<style scoped>
.number-tracked-edit {
    color: var(--Tag-Green, #89BF40);
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    text-decoration: none;
    cursor: pointer;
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
.items-wrap-graph {
    display: flex;
    justify-content: space-between;
}

.condition-dropdown {
    background-color: #222 !important;
    border: none;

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

.course-output {
    background-color: #222 !important;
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

.group-track-holes {
    border-right: 0.5px solid #4A4A4A;
}

.heading-detail {
    color: #FFF;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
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

.hole-track-bold {
    color: #FFF;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 700;
}

.grid-edit {
    color: var(--Tag-Green, #89BF40);
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    text-align: right;
    cursor: pointer;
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

.tag-track-group {
    color: #6D6D6D;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.number-course-info {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
}

.number-course-info>span {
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

.group-course-info {
    display: flex;
    flex-direction: column;
}

.group-weather-info {
    display: flex;
    flex-direction: column;
    padding-left: 10px;
}

.intervention-percentage {
    color: #FFF;
    text-align: right;
    font-family: "Barlow Condensed";
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
}

::v-deep .progress-problem .el-progress-bar__outer {
    background-color: #89BF40;
}

::v-deep .progress-problem .el-progress-bar__inner {
    background-color: #0090D0;
}

::v-deep .progress-success .el-progress-bar__outer {
    background-color: #FFB24C;
}

::v-deep .progress-success .el-progress-bar__inner {
    background-color: #0090D0;
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked {
        margin-bottom: 10px !important;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        /* justify-content: space-between; */
    }
}
</style>