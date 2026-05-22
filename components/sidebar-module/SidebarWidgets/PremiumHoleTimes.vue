<template>
<div class="premium-hole-time" @dragover.stop>
    <!-- Premium Hole Time Widget Start -->
    <div class="sidebar-module-main">
        <div class="bar-main highlighted-premium-hole">

            <div class="auto-assigned-player">
                <p>Feature reliant on
                    data-gathering
                    completion</p>
            </div>

            <div class="players-values-round">
                <el-button class="m-0 learn-premium">Learn More</el-button>
            </div>

        </div>

        <div class="bar-chart-premium">
            <BarChart />
        </div>

    </div>
    <!--  Premium Hole Time Widget  Ends -->
</div>
</template>

<script>
import "../../../assests/css/sidebar-module.css";
import BarChart from "../../charts/bar-chart.vue";
import {
    mapActions
} from "vuex";

export default {
    props: {
        playerData: {
            type: Object,
            default: null,
        }
    },
    // watch: {
    //     playerData: {
    //         immediate: true,
    //         deep: true,
    //         handler(newValue, oldValue) {
    //             this.updateData(newValue)
    //         }
    //     }
    // },
    data() {
        return {};
    },
    methods: {
        // ...mapActions('tagSideBar', ['setPremiumHoleTimes']),
        async updateData(newData) {
            // await this.setPremiumHoleTimes();
        }
    },
    components: {
        BarChart
    }
}
</script>
