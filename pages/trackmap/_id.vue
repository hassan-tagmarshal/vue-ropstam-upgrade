<template>
    <div class="trackmap-main">
        <el-container class="container-main-menu">
        <el-header>
            <Header  @sideBarToggle="isShow = !isShow" />
        </el-header>
        <el-main class="main-menu-head d-flex">
            <div class="vertical-navbar">
                <Transition duration="100" name="bounce">
                    <MainMenu class="main-display-item"  v-if="isShow" />
                </Transition>
            </div>
            <div class="main-menu-content">
                <Map/>
                <!-- <Map @mapClicked="mapClicked" @getRoundDetails="getRoundDetails" /> -->
            </div>
            <div id="content" class="sidebar-drag-main-menu">
                <Transition name="slide-fade">
                    <Sidebar />
                </Transition>
            </div>
        </el-main>
        </el-container>
    </div>
</template>

<script>
import Header from "@/components/header/HeaderTee.vue";
import MainMenu from "@/components/main-menu/SideBar.vue";
import Sidebar from "@/components/trackmap/sidebar/sidebar.vue";
import Map from "@/components/trackmap/widgets/TrackMap.vue";

export default {
    head: {
        title: "Tagmarshal Trackmap",
    },
    mounted(){
    },
    data(){
        return {
            isShow: false,
            isSideBar:true,
        }
    },
    methods:{
        //---------------Toggle Trackmap SideBar----------------
        async toggleSideBar(){
            this.isSideBar= !this.isSideBar;
        },
    },
    components:{
        Header,
        MainMenu,
        Sidebar,
        Map,
    }
}
</script>
