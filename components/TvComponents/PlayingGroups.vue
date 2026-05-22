<template>
    <div :style="backgroundImageStyle">
        <div class="logo-box">
            <img src="~@/assests/icons/Tagmarshal-logo.png" alt="" class="logo-img">
        </div>
        <div class="table-container">
            <h3 class="table-title">PLAYING GROUPS:</h3>
            <el-carousel ref="pg_carousel" height="75vh" arrow="never" 
                :interval="interval"
                :autoplay="autoplay" 
                indicator-position="inside"
                @change="(index) => $emit('onChange', index)">
                <el-carousel-item v-for="(groups, index) in playingGroupData" :key="index">
                    <div class="playing-groups-table-wrapper">
                        <table class="playing-groups-table">
                            <thead>
                                <tr>
                                <th class="table-header" v-for="(header, index) in tableHeaders" :key="index">
                                    {{ header }}
                                </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(group, index) in groups" :key="index">
                                    <td>
                                        <span :style="{ backgroundColor: group.color }"
                                            class="tag-circle d-flex justify-content-around align-items-center">
                                            {{ group.tag }}
                                        </span>
                                    </td>
                                    <td>{{ group.teetime }}</td>
                                    <td>{{ group.currentTime }}</td>
                                    <td>{{ group.currentLocation }}</td>
                                    <td>
                                        <div class="player-names">
                                            <span>{{ group.playerNames }}</span>
                                        </div>
                                    </td>
                                    <td class="player-names">
                                        <span :style="{ backgroundColor: group.color }" class="status-dot"></span>
                                        {{ paceByColor(group.color) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </el-carousel-item>
            </el-carousel>
        </div>
    </div>
</template>


<script>
export default {
    props: {
        backgroundImageUrl: {
            type: String
        },
        playingGroupData: {
            type: Array,
            required: true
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
    data() {
        return {
            tableHeaders: ['Tag #', 'Tee Time', 'Current Time', 'Current Location', 'Player Names', 'Status'],
        };
    },
    watch: {
        resetTrigger() {
            this.$refs.pg_carousel.setActiveItem(0);
        },
    },
    computed: {
        backgroundImageStyle() {
            const imageUrl = this.backgroundImageUrl || require('@/assests/img/image-13.jpg');
            return {
                backgroundImage: `url(${imageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '100%',
                height: '100%',
            };
        }
    },
    methods: {
        paceByColor(color) {
            if (color === '#E93939') return 'Slow';
            else if (color === '#BC2ECB') return 'Delayer';
            return 'On Pace';
        },
    }
};
</script>

<style scoped>
.logo-box {
    position: absolute;
    right: 70px;
    height: 150px;
    width: 280px;
    border-radius: 0px 0px 8px 8px;
    background: linear-gradient(140.37deg, rgba(0, 0, 0, 0.6) 0.71%, rgba(0, 0, 0, 0.4) 99.46%);
    border: 1.51px solid transparent;
    border-image: linear-gradient(150.91deg, rgba(255, 255, 255, 0.1) 5.39%, rgba(255, 255, 255, 0.1) 95.59%);
    border-image-slice: 1;
    backdrop-filter: blur(10px);
    box-shadow: 0px 3.02px 3.02px -0.76px rgba(0, 0, 0, 0.25);
    display: flex;
    align-items: flex-end;
}

.logo-img {
    width: 75%;
    height: 40%;
    margin: 20px auto;
    display: block;
}

.table-container {
    width: 70%;
    height: auto;
    min-height: 75vh;
    position: absolute;
    top: 50%;
    left: 40%;
    transform: translate(-50%, -50%);
    background: white;
    border-radius: 12px;
    background: linear-gradient(140.37deg, rgba(0, 0, 0, 0.6) 0.71%, rgba(0, 0, 0, 0.4) 99.46%);
    border: 1.5px solid transparent;
    border-image: linear-gradient(150.91deg, rgba(255, 255, 255, 0.1) 5.39%, rgba(255, 255, 255, 0.1) 95.59%);
    border-image-slice: 1;
    backdrop-filter: blur(10px);
    padding: 20px;
    color: white;
    pointer-events: none;
}

.table-title {
    font-family: Barlow Condensed;
    font-weight: 600;
}

.table-header {
    white-space: nowrap;
}

.playing-groups-table {
    width: 100%;
    border-collapse: collapse;
    overflow-y: auto;
}

.playing-groups-table-wrapper {
    max-height: 70vh;
    overflow-y: auto;
}
.playing-groups-table-wrapper::-webkit-scrollbar {
  display: none;
  scrollbar-width: none;
}

.playing-groups-table th,
.playing-groups-table td {
    padding: 10px;
    text-align: left;
    position: relative;
}

.playing-groups-table th {
    font-size: 14px;
    border-bottom: 0.5px solid rgba(255, 255, 255, 0.3);
    border-top: 0.5px solid rgba(255, 255, 255, 0.3);
    padding-left: 10px;
    padding-right: 10px;
}

.playing-groups-table th:not(:last-child)::after {
    content: '';
    position: absolute;
    right: 0;
    top: 25%;
    bottom: 25%;
    width: 1px;
    background-color: rgba(255, 255, 255, 0.3);
}

.playing-groups-table td {
    font-size: 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.tag-circle {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-right: 8px;
}

.status-dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 8px;
}

.player-names {
    white-space: nowrap;
}
</style>