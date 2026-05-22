<template>
    <div class="tv-display">
        <el-carousel ref="carousel" :interval="duration"
            :autoplay="autoplay" arrow="never" indicator-position="none" height="100vh" @change="onChangeCarousel">
            <el-carousel-item v-if="tvSettings.playingGroupsActive">
                <playing-groups 
                    @onChange="onChangePlayingGroup" 
                    :playingGroupData="playingGroupData" 
                    :background-image-url="backgroundImage"
                    :autoplay="playingGroupsAutoPlay"
                    :interval="duration"
                    :resetTrigger="playingGroupResetTrigger"
                />
            </el-carousel-item>

            <el-carousel-item v-if="tvSettings.courseStatsActive">
                <tv-charts :background-image-url="backgroundImage" :dailyInfo="widgetDailyInfo" />
            </el-carousel-item>

            <el-carousel-item v-if="tvSettings.courseMapActive">
                <course-map :dailyInfo="widgetDailyInfo" />
            </el-carousel-item>
            
            <el-carousel-item v-if="tvSettings.advertMediaNames?.length > 0">
                <tv-advert 
                    @onChange="onChangeAdvert"
                    :adverts="tvSettings.advertMediaNames" 
                    :dailyInfo="widgetDailyInfo" 
                    :autoplay="advertAutoPlay"
                    :interval="duration"
                    :resetTrigger="advertResetTrigger"
                />
            </el-carousel-item>
        </el-carousel>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import HeaderTee from '~/components/header/HeaderTee.vue';
import CourseMap from '~/components/TvComponents/CourseMap.vue';
import PlayingGroups from '~/components/TvComponents/PlayingGroups.vue';
import TvAdvert from '~/components/TvComponents/TvAdvert.vue';
import TvCharts from '~/components/TvComponents/TvCharts.vue';

export default {
    name: "TvPage",
    components: {
        HeaderTee,
        PlayingGroups,
        TvCharts,
        CourseMap,
        TvAdvert,
    },
    data() {
        return {
            duration: 5000,
            backgroundImage: '',
            tvdisplayInterval: null,
            autoplay: true,
            advertIndex: 0,
            playingGroupIndex: 0,
            advertAutoPlay: false,
            playingGroupsAutoPlay: false,
            playingGroupResetTrigger: false,
            advertResetTrigger: false,
            playingGroupData: []
        };
    },
    computed: {
        ...mapState('tvpage', ['tvSettings', 'widgetDailyInfo', 'playingGroups']),
        slides() {
            const arr = [];
            if (this.tvSettings.playingGroupsActive) arr.push('playingGroups');
            if (this.tvSettings.courseStatsActive) arr.push('courseStats');
            if (this.tvSettings.courseMapActive) arr.push('courseMap');
            if (this.tvSettings.advertMediaNames?.length > 0) arr.push('advert');
            return arr;
        }
    },
    watch: {
        tvSettings: {
            deep: true,
            immediate: true,
            handler(newValue) {
                if (newValue) {
                    this.duration = (newValue.displayInterval || 10) * 1000;
                    this.backgroundImage = newValue.backgroundMediaNames?.[0]?.url;
                }
            }
        },
        playingGroups: {
            deep: true,
            immediate: true,
            handler(newValue) {
                if (newValue && newValue.data) {
                    this.playingGroupData = this.createTablePages(newValue.data, 10);
                }
            }
        },
    },
    mounted() {
        this.fetchSettings();
        this.fetchDailyInfo();
        this.fetchPlayingGroups();
        
    }, 
    created() {
        this.tvdisplayInterval = setInterval(() => {
            this.fetchSettings();
            this.fetchDailyInfo();
            this.fetchPlayingGroups();
        }, 300000); // Refresh daily info every 5 minutes
    },
    beforeDestroy(){
      if (this.tvdisplayInterval) {
            clearInterval(this.tvdisplayInterval);
            this.tvdisplayInterval = null;
      }
    },
    methods: {
        onChangeCarousel(index) {
            if (this.slides[index] === 'playingGroups' && this.playingGroupData.length > 1 ) {
                this.autoplay = false;
                this.playingGroupsAutoPlay = true;
                this.playingGroupIndex = 0;
                this.playingGroupResetTrigger = !this.playingGroupResetTrigger;
            }
            if (this.slides[index] === 'advert' && this.tvSettings.advertMediaNames.length > 1) {
                this.autoplay = false;
                this.advertAutoPlay = true;
                this.advertIndex = 0;
                this.advertResetTrigger = !this.advertResetTrigger;
            }
        },
        onChangePlayingGroup(index) {
            this.playingGroupIndex = index;
            if (this.slides.length > 1 && this.playingGroupIndex === this.playingGroupData.length - 1) {
                this.playingGroupsAutoPlay = false;
                this.autoplay = true;
            }
        },
        onChangeAdvert(index) {
            this.advertIndex = index;
            if (this.slides.length > 1 && this.advertIndex === this.tvSettings.advertMediaNames.length - 1) {
                this.advertAutoPlay = false;
                this.autoplay = true;
            }
        },
        checkSingleSlideAutoplay() {
            if (this.slides.length === 1) {
                if (this.slides[0] === 'playingGroups') this.playingGroupsAutoPlay = true;
                if (this.slides[0] === 'advert') this.advertAutoPlay = true;
            }
        },
        async fetchSettings() {
            try {
                await this.$store.dispatch('tvpage/fetchTvSettings');
            } 
            catch (error) {
                this.$vToastify.error(error);
            }
        },
        async fetchDailyInfo() {
            try {
                await this.$store.dispatch('tvpage/fetchWidgetDailyInfo');
            } 
            catch (error) {
                this.$vToastify.error(error);
            }
        },
        async fetchPlayingGroups() {
            try {
                await this.$store.dispatch('tvpage/fetchPlayingGroups');
                this.checkSingleSlideAutoplay();
            } 
            catch (error) {
                this.$vToastify.error(error);
            }
        },
        createTablePages(data, size) {
            const result = [];
            for (let i = 0; i < data.length; i += size) {
                result.push(data.slice(i, i + size));
            }
            return result;
        },
    }
};
</script>

<style scoped>
:deep(.el-carousel__container) {
    position: unset;
    height: 100vh;
}

.tv-display {
    height: 100%;
    pointer-events: none;
}

.el-carousel__container {
    height: 100%;
}
</style>