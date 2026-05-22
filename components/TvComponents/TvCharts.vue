<template>
    <div class="tv-charts" :style="backgroundImageStyle">
        <div class="logo-box">
            <img src="~@/assests/icons/Tagmarshal-logo.png" alt="" class="logo-img">
        </div>
        <div class="groups">
            <div class="widget-info-container ps-4">
                <div class="title-container">
                    <h3 class="widget-title">GROUPS:</h3>
                </div>
                <div class="expected-container d-flex align-items-center p-2">
                    <img src="~@/assests/img/rectangle-21.png" alt="" width="5" class="ms-2">
                    <p class="m-0 ps-2 d-flex flex-column ">Groups in play <span> {{ dailyInfo.inPlay }}</span>
                    </p>
                </div>
                <div class="expected-container d-flex align-items-center p-2 mt-4">
                    <img src="~@/assests/img/rectangle-20.png" alt="" width="5" class="ms-2">
                    <p class="m-0 ps-2 d-flex flex-column">Groups On Pace <span> {{ dailyInfo.onPace }}</span></p>
                </div>
            </div>
        </div>
        
        <div class="table-container">
            <div class="table-container-round-average">
                <AverageRound :dailyInfo="dailyInfo" />
            </div>
            <div class="table-container-hole-stats">
                <HoleStats />
            </div>
        </div>
    </div>
</template>

<script>
import HoleStats from "~/components/TvComponents/hole-stats/HoleStats.vue";
import AverageRound from "~/components/TvComponents/averageRoundTime/averageRound.vue";
import MapSidebar from './MapSidebar.vue';

export default {
    components: {
        HoleStats,
        AverageRound,
        MapSidebar,
    },
    props: {
        backgroundImageUrl: {
            type: String,
            default: require('@/assests/img/image-13.jpg')
        },
        dailyInfo: {
            type: Object,
            required: true
        }
    },
    computed: {
        backgroundImageStyle() {
            return {
                backgroundImage: `url(${this.backgroundImageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '100%',
                height: '100%',
            };
        }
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
    }
};
</script>

<style scoped>
.logo-box {
    display: flex;
    position: absolute;
    right: 70px;
    height: 150px;
    width: 280px;
    align-items: flex-end;
    border-radius: 0px 0px 8px 8px;
    background: linear-gradient(140.37deg, rgba(0, 0, 0, 0.6) 0.71%, rgba(0, 0, 0, 0.4) 99.46%);
    border: 1.51px solid transparent;
    border-image: linear-gradient(150.91deg, rgba(255, 255, 255, 0.1) 5.39%, rgba(255, 255, 255, 0.1) 95.59%);
    border-image-slice: 1;
    backdrop-filter: blur(10px);
    box-shadow: 0px 3.02px 3.02px -0.76px rgba(0, 0, 0, 0.25);
}
.logo-img {
    width: 75%;
    height: 40%;
    margin: 20px auto;
    display: block;
}

.groups {
    display: flex;
    position: absolute;
    top: 200px;
    right: 70px;
    height: auto;
    width: 280px;
    border-radius: 8px;
    padding: 1rem 0 2rem 0;
    background: linear-gradient(140.37deg, rgba(0, 0, 0, 0.6) 0.71%, rgba(0, 0, 0, 0.4) 99.46%);
    border: 1.51px solid transparent;
    border-image: linear-gradient(150.91deg, rgba(255, 255, 255, 0.1) 5.39%, rgba(255, 255, 255, 0.1) 95.59%);
    border-image-slice: 1;
    backdrop-filter: blur(10px);
    box-shadow: 0px 3.02px 3.02px -0.76px rgba(0, 0, 0, 0.25);
}
.widget-info-container {
    color: #fff;
}
.widget-info-container p {
    font-family: 'Barlow Condensed';
    font-size: 22px;
    font-weight: 400;
    text-align: left;
}
.title-container {
    display: flex;
    flex-direction: column;
    padding-bottom: 20px;
}
.widget-title {
    text-align: left;
    font-size: 30px;
    font-weight: 600;
    font-family: 'Barlow Condensed';
}
.expected-container {
    width: 230px;
    border-radius: 5px;
    background: linear-gradient(90deg, rgba(52, 52, 52, 198) 77%, rgba(100, 100, 100, 146) 217%);
}

.tv-charts {
    display: flex;
    flex-direction: row;
}

.course-sidebar {
    position: absolute;
    margin-right: 59px;
    height: 100%;
    width: 20%;
    background: linear-gradient(270deg, rgb(52 52 52 / 64%) 77%, rgb(100 100 100 / 41%) 217%);
    left: 12px;
}

.table-container {
    display: flex;
    position: absolute;
    flex-direction: column;
    width: 65rem;
    height: auto;
    top: 5%;
    left: 5%;
}

.table-container-hole-stats {
    overflow-x: auto;
    width: 92%;
    background: white;
    border-radius: 12px;
    background: linear-gradient(140.37deg, rgba(0, 0, 0, 0.6) 0.71%, rgba(0, 0, 0, 0.4) 99.46%);
    border: 1.5px solid transparent;
    border-image: linear-gradient(150.91deg, rgba(255, 255, 255, 0.1) 5.39%, rgba(255, 255, 255, 0.1) 95.59%);
    border-image-slice: 1;
    backdrop-filter: blur(10px);
    color: white;
}

.table-container-round-average {
    margin-bottom: 20px;
    overflow-x: auto;
    width: 92%;
    background: white;
    border-radius: 12px;
    background: linear-gradient(140.37deg, rgba(0, 0, 0, 0.6) 0.71%, rgba(0, 0, 0, 0.4) 99.46%);
    border: 1.5px solid transparent;
    border-image: linear-gradient(150.91deg, rgba(255, 255, 255, 0.1) 5.39%, rgba(255, 255, 255, 0.1) 95.59%);
    border-image-slice: 1;
    backdrop-filter: blur(10px);
    color: white;
}
</style>