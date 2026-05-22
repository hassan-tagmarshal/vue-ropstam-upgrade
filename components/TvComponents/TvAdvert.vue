<template>
    <div class="advert-container">
        <div class="advertisement-nav d-flex justify-content-between">
            <div class="logo-box ps-3">
                <img src="~@/assests/icons/Tagmarshal-logo.svg" alt="" class="logo-img">
            </div>
            <div class="pace-indicator-box me-5 mt-2">
                <div class="round-times me-5">
                    <h4>Round Times:</h4>
                    <p class="base-text">{{ onPace ? 'On Pace' : 'Slow' }} 
                        <img v-if="onPace" src="~@/assests/img/badge-tick.png" alt="" height="20" width="20">
                    </p>
                </div>
                <div class="expected me-5">
                    <h4>{{ formatHourMinute(dailyInfo.dailyAverage) }}</h4>
                    <p class="base-text">Expected Time
                    </p>
                </div>
                <div class="goal me-5">
                    <h4>{{ formatHourMinute(dailyInfo.goalTime) }}</h4>
                    <p class="base-text">Goal Time
                    </p>
                </div>
            </div>
        </div>
        <el-carousel ref="ads_carousel" height="100vh" arrow="never" 
            :interval="interval"
            :autoplay="autoplay" 
            indicator-position="outside"
            @change="(index) => $emit('onChange', index)">
            <el-carousel-item v-for="(advert, index) in adverts" :key="index">
                <div class="img-box">
                    <img :src="advert.url" alt="" class="advert-img">
                </div>
            </el-carousel-item>
        </el-carousel>
    </div>

</template>

<script>
export default {
    props: {
        adverts: {
            type: Object,
            required: true,
        },
        dailyInfo: {
            type: Object,
            required: true,
        },
        interval: {
            type: Number,
            default: 3000
        },
        autoplay: {
            type: Boolean
        },
        resetTrigger: {
            type: Number,
            default: 0
        }
    },
    watch: {
        resetTrigger() {
            this.$refs.ads_carousel.setActiveItem(0);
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
        formatHourMinute(timeStr) {
            if (!timeStr) return '';
            const [h, m] = timeStr.split(':');
            return `${h}:${m}`;
        },
    },
}
</script>

<style scoped>
.advertisement-nav {
    color: #fff;
    height: 72px;
    width: 100%;
    background: linear-gradient(90deg, #191D21 0%, #30383D 100%);
}

.img-box {
    background-size: cover;
    background-position: center;
}

.advert-img {
    width: -webkit-fill-available;
    height: 100vh;
    object-fit: fill;
}

.logo-box {
    display: flex;
    align-items: center;
}

.logo-img {
    width: 150px !important;
}

.pace-indicator-box {
    display: flex;
}

.round-times,
.expected,
.goal {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.round-times {
    height: 10% !important;
    display: flex;
    flex-direction: column;
}

h4 {
    margin-bottom: 0rem !important;
    font-family: Barlow Condensed;
    font-weight: 600;

}

.base-text {
    font-family: Roboto;
    font-weight: 400;
}
.advert-container{
    pointer-events: none;
}
</style>