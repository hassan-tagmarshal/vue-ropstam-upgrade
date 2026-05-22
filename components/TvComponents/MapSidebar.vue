<template>
    <div class="course-sidebar">
        <div class="logo-box pt-3">
            <img src="~@/assests/icons/Tagmarshal-logo.png" alt="" class="logo-img">
        </div>

        <div class="widget-info-container pt-5 ps-4">
            <div class="title-container">
                <h3 class="widget-title">{{ dynamicSidebarTitle }}</h3>
                <p>{{ dynamicSidebarStatus }} 
                    <img v-if="dynamicSidebarStatus === 'On Pace'" src="~@/assests/img/badge-tick.png" alt="" height="20" width="20">
                </p>
            </div>
            <div class="expected-container d-flex align-items-center p-2">
                <img v-if="dynamicSidebarStatus === 'On Pace'" src="~@/assests/img/rectangle-20.png" alt="" width="5" class="ms-2">
                <img v-else src="~@/assests/img/rectangle-22.png" alt="" width="5" class="ms-2">
                <p class="m-0 ps-2 d-flex flex-column">{{ dynamicTopCardTitle }} <span> {{ dynamicTopCardVal }}</span>
                </p>
            </div>
            <div class="expected-container d-flex align-items-center p-2 mt-4">
                <img src="~@/assests/img/rectangle-21.png" alt="" width="5" class="ms-2">
                <p class="m-0 ps-2 d-flex flex-column">{{ dynamicBottomCardTitle }} <span> {{ dynamicBottomCardVal
                        }}</span></p>
            </div>
        </div>

    </div>
</template>

<script>

export default {
    props: {
        context: {
            type: String,
            required: true,
            validator(value) {
                return ['map', 'chart'].includes(value) // Ensures the context is either 'map' or 'chart'
            }
        },
        mapSidebarTitle: {
            type: String,
        },
        mapSidebarStatus: {
            type: String,
        },
        expectedTitle: {
            type: String,
        },
        goalTitle: {
            type: String,
        },
        statusIcon: {
            type: String,
        },
        expectedIcon: {
            type: String,
            default: '~@/assests/img/rectangle-20.png' // Default icon
        },
        goalIcon: {
            type: String,
            default: '~@/assests/img/rectangle-21.png' // Default icon
        },
        expectedTime: {
            type: String,
        },
        goalTime: {
            type: String,
        },
        inPlayTitle: {
            type: String,
        },
        inPlayVal: {
            type: String,
        },
        onPaceTitle: {
            type: String,
        },
        onPaceval: {
            type: String,
        },
        chartSidebarTitle: {
            type: String,
        },
        chartSidebarStatus: {
            type: String,
        }
    },
    computed: {
        dynamicSidebarTitle() {
            return this.context === 'map' ? this.mapSidebarTitle : this.chartSidebarTitle
        },
        dynamicSidebarStatus() {
            return this.context === 'map' ? this.mapSidebarStatus : this.chartSidebarStatus
        },
        dynamicTopCardTitle() {
            return this.context === 'map' ? this.expectedTitle : this.inPlayTitle
        },
        dynamicTopCardVal() {
            return this.context === 'map' ? this.expectedTime : this.inPlayVal
        },
        dynamicBottomCardTitle() {
            return this.context === 'map' ? this.goalTitle : this.onPaceTitle
        },
        dynamicBottomCardVal() {
            return this.context === 'map' ? this.goalTime : this.onPaceval
        }
    }
}
</script>

<style scoped>
.course-sidebar {
    min-width: 300px;
}

.logo-box {
    display: flex;
    align-items: center;
}

.logo-img {
    width: 60%;
    height: 8%;
    margin: 20px auto;
}

.widget-info-container {
    color: #fff;
}

.title-container {
    display: flex;
    flex-direction: column;
}

.widget-title {
    font-family: Barlow Condensed;
    text-align: left;
    font-size: 40px;
}

.widget-info-container p {
    font-family: Roboto;
    font-size: 22px;
    font-weight: 400;
    text-align: left;

}

.expected-container {
    background: linear-gradient(90deg, rgba(52, 52, 52, 198) 77%, rgba(100, 100, 100, 146) 217%);
    width: 80%;
    border-radius: 5px;
}
</style>