<template>
    <div class="map-container">
        <l-map v-if="isMapLoaded" :options="{
            preferCanvas: true,
            zoom: zoom,
            zoomSnap: zoomSnap,
            maxZoom: maxZoom,
            minZoom: minZoom,
            zoomControl: false,
            dragging: false,
            scrollWheelZoom: false,
            doubleClickZoom: false
        }" ref="map" :center="center" :bounds="bounds" :maxBounds="maxBounds" @ready="onMapReady" className="mainMap"
            style="
          height: 100%;
          width: 100%;
          position: fixed;
          background-color: #22222230;
        ">
            <l-image-overlay :url="mapUrl" className="leaflet-image-size" :bounds="mapBounds" />
            <template v-if="showFlags">
                <l-image-overlay className="flags" @load="flagsLoaded" :url="flagUrl" :bounds="flagBounds" />
            </template>

            <!--Round Markers On The Map-->
            <template v-for="(player, index) in players">
                <template v-if="roundEnded">
                    <l-marker v-if="player.roundId != undefined" :key="index" :center="player.lagLng"
                        :lat-lng="player.lagLng" :icon="player.icon" />
                    <l-marker v-else-if="player.roundId == undefined && player.isMarshal != undefined" 
                        :key="index + 1" :lat-lng="player.lagLng" :icon="player.icon" />
                    <template v-else>
                        <l-marker v-if="getActiveInactiveRounds == 'set-inactive'" :key="index" :lat-lng="player.lagLng"
                            :center="player.lagLng" :icon="player.icon" />
                    </template>
                </template>


                <!-- IF LOCATION CHANGED -->
                <template v-else>
                    <l-moving-marker v-if="player.roundId != undefined" :key="player.deviceId" :duration="5000"
                        :lat-lng="player.lagLng" :icon="player.icon" />

                    <l-moving-marker v-else-if="player.roundId == undefined && player.isMarshal != undefined"
                        :key="player.deviceId + 1" :duration="5000" :lat-lng="player.lagLng" :icon="player.icon" />
                    <template v-else>
                        <l-marker v-if="getActiveInactiveRounds == 'set-inactive'" :key="index" :lat-lng="player.lagLng"
                            :center="player.lagLng" :icon="player.icon"  />
                    </template>
                </template>
            </template>

        </l-map>
        <map-sidebar 
            :context="'map'" :mapSidebarTitle="'Round Times:'" :expectedTitle="'Expected Time:'"
            :goalTitle="'Goal Time:'" :mapSidebarStatus="onPace ? 'On Pace' : 'Slow'" 
            :expectedTime="dailyInfo.dailyAverage" :goalTime="dailyInfo.goalTime" 
        />
    </div>
</template>

<script>
import { latLng, icon, divIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { latLngBounds } from 'leaflet'
import { LMap, LImageOverlay, LMarker, LControlZoom } from 'vue2-leaflet'
import { mapActions, mapMutations, mapGetters } from 'vuex'
import { cloneDeep } from 'lodash-es'
import MapSidebar from './MapSidebar.vue'

export default {
    components: {
        LMap,
        LImageOverlay,
        LMarker,
        LControlZoom,
        latLng,
        icon,
        divIcon,
        MapSidebar,
    },
    props: {
        dailyInfo: {
            type: Object,
            required: true,
        },
    },    
    data() {
        return {
            isSup: false,
            isFB: false,
            isMarshal: false,
            isDateFristTimeRander: true,
            devicesLength: "",
            devicesOnMap: [],
            openWidget: "",
            roundsData: "",
            bounds: "",
            maxBounds: "",
            isMapLoaded: false,
            isPlayersLoaded: false,
            players: [],
            previousDevices: [],
            mapUrl: "",
            flagUrl: "",
            mapBounds: [],
            flagBounds: [],
            maxZoom: 20,
            minZoom: 14,
            center: [],
            zoom: 10,
            zoomSnap: 0.05,
            roundEnded: false,
            intervalId: null,
            flagsData: {
                showFlags: true,
            },
        };
    },
    computed: {
        ...mapGetters("mapDashboard", [
            "getAllFlags",
        ]),
        showFlags() {
            if (this.flagsData) return this.flagsData.showFlags;
        },
        onPace() {
            const  timeStringToSeconds = (timeStr) => {
                if (!timeStr) return 0;
                const [h, m, s] = timeStr.split(':').map(Number);
                return h * 3600 + m * 60 + s;
            }
            const goalTimeSec = timeStringToSeconds(this.dailyInfo.goalTime);
            const dailyAverageSec = timeStringToSeconds(this.dailyInfo.dailyAverage);
            return goalTimeSec > dailyAverageSec;
        },
    },
    watch: {
        getAllFlags: {
            deep: true,
            immediate: true,
            handler(newValue) {
                this.flagsData = newValue;
                this.getRounds();
            },
        },
        getActiveInactiveRounds: {
            async handler() {
                if (this.getActiveInactiveRounds == "set-inactive") {
                    await this.getRounds();
                }
            },
        },
    },
    async mounted() {
        await this.getMapDetails();
        await this.getRounds();
    },
    created() {
        this.intervalId = setInterval(async () => {
            await this.getRounds();
        }, 15000);
    },  
    beforeDestroy() {
        if (this.intervalId) clearInterval(this.intervalId);
    },
    methods: {
        ...mapActions("tagSideBar", ["index"]),
        ...mapMutations("gapTimeMonitor", ["commitActiveRoundsData"]),
        flagsLoaded(e) {
            e.target.options.className;
        },
        onMapReady() {
            this.bounds = latLngBounds([this.mapBounds[0], this.mapBounds[1]]);
        },
        //----------------GET TAGS ICON------------------
        getImage(number, color, item) {
            let topIconColor = 'background-color:#353535'
            let tagClass = item.isCart ? 'm-badge' : 'm-badge-app'
            let iconClass = 'app-badge-top-icon'

            if (item.isProblem === true) {
                return (
                    "<div class=" +
                    tagClass +
                    " style=" +
                    color +
                    "><span>" +
                    number +
                    "</span><span class='" +
                    iconClass +
                    "' style='background-color:#E93939; position:absolute; box-shadow:2px 3px 4px 0px rgba(0,0,0,0.25); bottom:17px; right:-12px; height:20px; display:flex; align-items:center; justify-content:center; width:20px; line-height:15px; border-radius:50%; border:1px solid white;'><img style='width:14px; height:14px;' src=" +
                    require("../../assests/icons/problem.svg") +
                    "> </span></div>"
                );
            } else if (item.isProjected === true) {
                return (
                    "<div class=" +
                    tagClass +
                    " style=" +
                    color +
                    "><span>" +
                    number +
                    "</span><span class='" +
                    iconClass +
                    "' style='background-color:#231F20; position:absolute; box-shadow:2px 3px 4px 0px rgba(0,0,0,0.25); bottom:17px; right:-12px; height:20px; display:flex; align-items:center; justify-content:center; width:20px; line-height:15px; border-radius:50%; border:1px solid white;'><img src=" +
                    require("../../assests/icons/projected.svg") +
                    "> </span></div>"
                );
            } else if (item.isApp === true) {
                return (
                    "<div class=" +
                    tagClass +
                    " style=" +
                    color +
                    "><span>" +
                    number +
                    "</span><span class='" +
                    iconClass +
                    "' style='background-color:" +
                    topIconColor +
                    "; position:absolute; box-shadow:2px 3px 4px 0px rgba(0,0,0,0.25); bottom:17px; right:-12px; height:20px; display:flex; align-items:center; justify-content:center; width:20px; line-height:15px; border-radius:50%; border:1px solid white;'><svg width='11' height='13' viewBox='0 0 12 23' fill='none' xmlns='http://www.w3.org/2000/svg'>\n" +
                    '<path d="M10.2927 0.444458H1.70717C1.51205 0.444497 1.31885 0.485357 1.1386 0.564704C0.95836 0.64405 0.794607 0.760328 0.6567 0.906894C0.518794 1.05346 0.409437 1.22744 0.334879 1.41889C0.26032 1.61035 0.222021 1.81553 0.222168 2.0227V20.5344C0.222094 20.7415 0.260455 20.9465 0.335057 21.1379C0.409659 21.3292 0.519041 21.503 0.656951 21.6495C0.794861 21.7959 0.958596 21.912 1.1388 21.9913C1.319 22.0705 1.51214 22.1112 1.70717 22.1111H10.2927C10.6865 22.111 11.0642 21.9449 11.3427 21.6492C11.6212 21.3535 11.7776 20.9525 11.7777 20.5344V2.0227C11.7778 1.60436 11.6214 1.20311 11.3429 0.907156C11.0645 0.611203 10.6867 0.444775 10.2927 0.444458V0.444458ZM3.8805 1.403H8.11995C8.22717 1.403 8.31412 1.57272 8.31412 1.78277C8.31412 1.99282 8.22717 2.16344 8.11995 2.16344H3.8805C3.77272 2.16344 3.68717 1.99282 3.68717 1.78277C3.68717 1.57272 3.77357 1.403 3.8805 1.403ZM6.00065 20.5535C5.81306 20.5537 5.62962 20.4949 5.47353 20.3844C5.31743 20.2739 5.19571 20.1168 5.12374 19.9329C5.05177 19.7489 5.0328 19.5464 5.06922 19.3511C5.10564 19.1557 5.19581 18.9761 5.32834 18.8352C5.46087 18.6942 5.62979 18.5981 5.81375 18.5591C5.99771 18.5201 6.18843 18.5399 6.36179 18.616C6.53516 18.6921 6.68337 18.821 6.7877 18.9866C6.89202 19.1521 6.94777 19.3468 6.94788 19.546C6.94773 19.8128 6.84794 20.0687 6.67038 20.2576C6.49282 20.4465 6.25198 20.5529 6.00065 20.5535ZM10.6653 17.1039H1.33543V3.10764H10.6653V17.1039Z" fill="white"/>\n' +
                    "</svg></span></div>"
                );
            } else if (item.isApp === false && item.isCart === true) {
                return (
                    "<div class=" +
                    tagClass +
                    " style=" +
                    color +
                    "><span>" +
                    number +
                    "</span><span class='" +
                    iconClass +
                    "' style='background-color:" +
                    topIconColor +
                    "; position:absolute; box-shadow:2px 3px 4px 0px rgba(0,0,0,0.25); bottom:17px; right:-12px; height:20px; display:flex; align-items:center; justify-content:center; width:20px; line-height:15px; border-radius:50%; border:1px solid white;'><svg width='11' height='13' viewBox='0 0 12 23' fill='none' xmlns='http://www.w3.org/2000/svg'>\n" +
                    '<path d="M10.2927 0.444458H1.70717C1.51205 0.444497 1.31885 0.485357 1.1386 0.564704C0.95836 0.64405 0.794607 0.760328 0.6567 0.906894C0.518794 1.05346 0.409437 1.22744 0.334879 1.41889C0.26032 1.61035 0.222021 1.81553 0.222168 2.0227V20.5344C0.222094 20.7415 0.260455 20.9465 0.335057 21.1379C0.409659 21.3292 0.519041 21.503 0.656951 21.6495C0.794861 21.7959 0.958596 21.912 1.1388 21.9913C1.319 22.0705 1.51214 22.1112 1.70717 22.1111H10.2927C10.6865 22.111 11.0642 21.9449 11.3427 21.6492C11.6212 21.3535 11.7776 20.9525 11.7777 20.5344V2.0227C11.7778 1.60436 11.6214 1.20311 11.3429 0.907156C11.0645 0.611203 10.6867 0.444775 10.2927 0.444458V0.444458ZM3.8805 1.403H8.11995C8.22717 1.403 8.31412 1.57272 8.31412 1.78277C8.31412 1.99282 8.22717 2.16344 8.11995 2.16344H3.8805C3.77272 2.16344 3.68717 1.99282 3.68717 1.78277C3.68717 1.57272 3.77357 1.403 3.8805 1.403ZM6.00065 20.5535C5.81306 20.5537 5.62962 20.4949 5.47353 20.3844C5.31743 20.2739 5.19571 20.1168 5.12374 19.9329C5.05177 19.7489 5.0328 19.5464 5.06922 19.3511C5.10564 19.1557 5.19581 18.9761 5.32834 18.8352C5.46087 18.6942 5.62979 18.5981 5.81375 18.5591C5.99771 18.5201 6.18843 18.5399 6.36179 18.616C6.53516 18.6921 6.68337 18.821 6.7877 18.9866C6.89202 19.1521 6.94777 19.3468 6.94788 19.546C6.94773 19.8128 6.84794 20.0687 6.67038 20.2576C6.49282 20.4465 6.25198 20.5529 6.00065 20.5535ZM10.6653 17.1039H1.33543V3.10764H10.6653V17.1039Z" fill="white"/>\n' +
                    "</svg></span></div>"
                );
            } else if (
                item.isCart === false &&
                item.isApp == false &&
                item.isProjected == false &&
                item.isProblem == false
            ) {
                return (
                    "<div class='m-badge-app' style=" +
                    color +
                    "><span >" +
                    number +
                    "</span></div>"
                );
            } else if (
                item.isCart === true &&
                item.isApp == false &&
                item.isProjected == false &&
                item.isProblem == false
            ) {
                return (
                    "<div class='m-badge' style=" +
                    color +
                    "><span >" +
                    number +
                    "</span></div>"
                );
            } else if (
                item.isCart === true &&
                item.isApp == undefined &&
                item.isProjected == undefined &&
                item.isProblem == undefined
            ) {
                return (
                    "<div class='m-badge' style=" +
                    color +
                    "><span >" +
                    number +
                    "</span></div>"
                );
            } else if (
                item.isCart === false &&
                item.isApp == undefined &&
                item.isProjected == undefined &&
                item.isProblem == undefined
            ) {
                return (
                    "<div class='m-badge-app' style=" +
                    color +
                    "><span >" +
                    number +
                    "</span></div>"
                );
            } else if (
                item.isApp === false &&
                item.isCart == false &&
                item.isProjected == undefined &&
                item.isProblem == undefined
            ) {
                return (
                    "<div class='m-badge-app' style=" +
                    color +
                    "><span >" +
                    number +
                    "</span></div>"
                );
            } else if (item.isMarshal) {
                return (
                    "<span class='staff-tag' style=" +
                    topIconColor +
                    ">" +
                    number +
                    "</span><div class=' staff-cart' style=" +
                    color +
                    '><span > <img class="staff-icon" src="' +
                    require("../../assests/icons/marshal-icon.svg") +
                    '"> </span></div>'
                );
            } else if (item.isDrinks) {
                return (
                    "<span class='staff-tag' style=" +
                    color +
                    ">" +
                    number +
                    "</span><div class=' staff-cart' style=" +
                    color +
                    '><span > <img class="staff-icon" src="' +
                    require("../../assests/icons/drinks-icon.svg") +
                    '"> </span></div>'
                );
            } else if (item.isSuper) {
                return (
                    "<span class='staff-tag' style=" +
                    color +
                    ">" +
                    number +
                    "</span><div class=' staff-cart' style=" +
                    color +
                    '><span > <img class="staff-icon" src="' +
                    require("../../assests/icons/superintendent-icon.svg") +
                    '"> </span></div>'
                );
            } else {
                return "";
            }
        },
        //-----------GET MAP AND FLAGS ---------------
        async getMapDetails() {
            const payload = {
                url: "/dashboard/getBoundsMapAndFlags",
            };
            let response = "";
            try {
                response = await this.index(payload);
            } catch (error) { }
            if (response == 500) {
                return;
            }
            if (response) {
                this.mapUrl = response.data.map;
                this.flagUrl = response.data.flags;
                this.mapBounds = [
                    [response.data.northEastLatitude, response.data.northEastLongitude],
                    [response.data.southWestLatitude, response.data.southWestLongitude],
                ];
                this.flagBounds = [
                    [response.data.northEastLatitude, response.data.northEastLongitude],
                    [response.data.southWestLatitude, response.data.southWestLongitude],
                ];
                this.center = [0, 0];
            }
            this.isMapLoaded = true;
        },
        //---------------GET ROUNDS DATA-----------------
        async getRounds() {
            const checkIfRoundEnded = cloneDeep(this.roundEnded);
            const activePayload = {
                url: "/dashboard/getActiveRounds",
            };
            const inactivePayload = {
                url: "/dashboard/getInactiveTags",
            };
            const activeresponse = await this.index(activePayload);
            this.roundsData = activeresponse.data
                ? activeresponse.data.map((item) => {
                    return item;
                })
                : [];
            this.commitActiveRoundsData(activeresponse);
            let inactiveresponse;
            if (this.getActiveInactiveRounds == "set-inactive") {
                inactiveresponse = await this.index(inactivePayload);
                this.roundsData = [...activeresponse.data, ...inactiveresponse.data];
            } else {
                this.roundsData = [...activeresponse.data];
            }

            this.previousDevices = cloneDeep(this.players);
            if (checkIfRoundEnded) {
                this.roundEnded = true;
            } else if (this.previousDevices.length < this.roundsData.length) {
                this.roundEnded = true;
            } else if (this.roundsData.length < this.previousDevices.length) {
                this.roundEnded = true;
            }

            await this.mapCurrentPlayers();

            if (checkIfRoundEnded) {
                this.roundEnded = false;
            } else if (this.previousDevices.length < this.roundsData.length) {
                this.roundEnded = false;
            } else if (this.roundsData.length < this.previousDevices.length) {
                this.roundEnded = false;
            }
        },
        //--------------GET TAGS DATA----------------
        async mapCurrentPlayers() {
            this.previousDevices = cloneDeep(this.players);
            let response;
            response = this.roundsData;
            if (response) {
                this.players = response;
                let counter = 0;
                if (this.players) {
                    this.players.filter((item) => {
                        let color = item.color;
                        let classname = "custom-div-icon" + " device-" + item.deviceId;
                        if (item.roundId != undefined) {
                            classname = "custom-div-icon" + " device-" + item.deviceId;
                        } else if (
                            item.roundId === undefined &&
                            item.isMarshal != undefined
                        ) {
                            classname = "custom-div-icon" + " device-" + item.deviceId;
                        } else if (
                            item.roundId === undefined &&
                            item.isMarshal === undefined
                        ) {
                            classname = "custom-div-icon inactive-tag";
                        }
                        item.icon = divIcon({
                            className: classname,
                            html: this.getImage(item.tag, `background-color:${color}`, item),
                            iconSize: [30, 42],
                            iconAnchor: [15, 42],
                        });
                        item.lagLng = [
                            item.position.coordinates[1],
                            item.position.coordinates[0],
                        ];
                    });
                    this.isPlayersLoaded = true;
                }
            }
        },
    },
};
</script>

<style>
.course-sidebar {
    position: absolute;
    margin-right: 50px;
    height: 100%;
    width: 20%;
    background: linear-gradient(270deg, rgba(52, 52, 52, 198) 77%, rgba(100, 100, 100, 146) 217%)
}
.map-container {
    display: flex;
    flex-direction: row-reverse;
}

.leaflet-container {
    margin: 0;
    width: -webkit-fill-available !important;
}

.leaflet-marker-icon.leaflet-interactive {
    margin-top: -25px !important;
    height: 45px !important;
}

.custom-div-icon i {
    position: absolute;
    width: 22px;
    font-size: 22px;
    left: 0;
    right: 0;
    margin: 10px auto;
    text-align: center;
}

.leaflet-control-zoom {
    display: block !important;
    margin-top: 35px !important;
    margin-right: -75px !important;
}

.m-badge {
    color: white;
    width: 28px;
    height: 28px;
    text-align: center;
    line-height: 26px;
    border: 1px solid white;
    box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
    text-decoration: none;
    position: relative;
    font-size: 19px;
    display: inline-block;
    border-radius: 2px;
    font-family: "Barlow Condensed";
    font-style: normal;
    font-weight: 500;
}

.m-badge-app {
    width: 35px;
    height: 35px;
    box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;

    border-radius: 28px;
    text-align: center;
    line-height: 28px;
    border: 1px solid white;
    text-decoration: none;
    position: relative;

    font-family: "Barlow Condensed";
    font-style: normal;
    font-weight: 500;
    font-size: 19px;
    text-transform: uppercase;
    color: #ffffff;
}

.staff-cart {
    color: white;
    width: 28px;
    height: 28px;
    text-align: center;
    box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
    line-height: 26px;
    border: 1px solid white;
    text-decoration: none;
    position: relative;
    font-size: 19px;
    display: inline-block;
    border-radius: 2px;
    font-family: "Barlow Condensed";
    font-style: normal;
    font-weight: 500;
}

.staff-icon {
    margin-bottom: 5px;
    margin-left: 2px;
}

.staff-tag {
    color: white;
    position: absolute;
    top: -19px;
    left: 18px;
    z-index: 100;
    width: 28px;
    box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
    height: 28px;
    border: 1px solid white;
    border-radius: 28px;
    text-align: center;
    line-height: 26px;
    text-decoration: none;
    font-size: 19px;
    display: inline-block;
    font-family: "Barlow Condensed";
    font-style: normal;
    font-weight: 500;
}

.m-badge:hover {
    background: #89bf40;
}

.badge-top-icon:hover {
    cursor: pointer;
}

.app-badge-top-icon {
    position: absolute;
    box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);

    bottom: 17px;
    right: -12px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    line-height: 15px;
    border-radius: 50%;
    border: 1px solid white;
    background-color: #231f20;
    color: white;
}

.inactive-tag {
    opacity: 0.4;
}

.m-badge .badge-top-icon {
    position: absolute;
    top: -10px;
    right: -10px;
    height: 19px !important;
    width: 17px !important;
    display: flex;
    align-items: center;
    box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
    justify-content: center;
    line-height: 15px;
    border: 1px solid white;
    background-color: #231f20;
    color: white;
}
::v-deep .leaflet-control {
  visibility: hidden !important;
}
.badge-top-icon {
    top: -13px !important;
    border-radius: 0% !important;
}

.trackmap-fix-date {
    padding-left: 175px !important;
}

.leaflet-control-attribution {
    display: none !important;
}
</style>
