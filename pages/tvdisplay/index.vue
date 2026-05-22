<template>
    <div class="interaction-main">
        <el-container class="container-main-interactions">
            <el-header>
                <HeaderTee @sideBarToggle="isShow = !isShow" />
            </el-header>
            <Transition duration="100" name="bounce">
                <SideBar v-if="isShow" />
            </Transition>
            <!-- <MobileMenu /> -->

            <el-main class="main-menu-head">
                <div class="flexbox">
                    <div class="main-menu-content">
                        <div class="module-container">
                            <Settings />
                        </div>
                    </div>
                </div>
            </el-main>
        </el-container>
    </div>
</template>

<script>
import "../../assests/css/interactions.css";
import HeaderTee from '../../components/header/HeaderTee.vue'
import SideBar from '../../components/main-menu/SideBar.vue'
import '../../assests/css/main-menu.css'
import Settings from '../../components/TvComponents/Settings.vue';


export default {
    components: {
        HeaderTee,
        SideBar,
        Settings,
    },
    data() {
        return {
            isShow: false,
            LocalData: true,

        };
    },
    mounted() {
        const vm = this;
        window.onload = function () {
            if (performance.navigation.type === 1) {
                console.log("Page reloaded");
                vm.LocalData = false;
                vm.isShow = true;
            }
        }
        if (this.LocalData == false) {
            this.$store.commit('mapDashboard/commitAllowLocalSidebarData', false);
        }
    },
    computed: {

    },
    methods: {

    },
};
</script>

<style scoped>
.module-container {
    padding: 100px 0px;
}
</style>