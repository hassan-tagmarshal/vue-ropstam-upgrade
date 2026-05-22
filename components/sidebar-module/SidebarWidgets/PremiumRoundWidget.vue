<template>
<div class="premium-round-widget" @dragover.stop>
    <!-- Premium Round Information Popover  Start -->
    <div class="bar-main highlighted-premium-round">
        <div class="auto-assigned-player">
            <p>Upgrade to premium
                to access the
                Round Control Module</p>
        </div>
        <div class="players-values-round">
            <el-button type="success" class="contact-premium"><img src="~@/assests/icons/edit.svg" alt=""> Contact Me</el-button>
            <el-button class="m-0 learn-premium">Learn More</el-button>
        </div>
    </div>
    <!-- Premium Round Information Popover  Ends -->

    <!-- Premium Round Information Widget Start -->
    <div class="premium-round">
    </div>
    <!-- Premium Round Information Widget Ends -->

</div>
</template>

<script>
import "../../../assests/css/sidebar-module.css";
export default {
    props: {
        playerData: {
            type: Object,
            default: null,
        }
    },
    watch: {
        // playerData: {
        //     immediate: true,
        //     deep: true,
        //     handler(newValue, oldValue) {
        //         this.updateData(newValue)
        //     }
        // }
    },
    data() {
        return {
            minutes: 0,
            hours: 0,
            start: 0,
        };
    },
    methods: {
        async updateData(newData) {
            // console.log("Updating ::::: ", newData)
            // await this.setGraphData();
        },
    },
    components: {}
}
</script>
<style>
.premium-round{
    height:235px;
}
</style>
