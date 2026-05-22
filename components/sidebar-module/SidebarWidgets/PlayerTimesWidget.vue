<template>
<div class="player-times-widget" @dragover.stop>
    <!-- Players Teetime  Popover Start -->
    <template  v-if="seen==false">
    <div class="highlighted-players-teetime-widget" id="hide">
    </div>
    </template>
    <!-- Players Teetime Popover  Ends -->

    <!-- Player Times Widget Popover Start -->
    <div class="bar-main highlighted-text" v-show="isShow">
        <div class="settings-round">
            <img src="~@/assests/icons/close.svg" alt="" class="img-fluid" @click="isShow = !isShow">
        </div>

        <div class="auto-assigned-player-times">
            <p>Are you sure you want to remove this teetime?</p>
        </div>

      <div class="players-values">
        <el-button type="info" class="remove-player-highlighted-cancel" @click="isShow = !isShow">Cancel</el-button>
        <el-button @click.native="removeTeetime()" type="danger" class="remove-player-highlighted">
          <img src="~@/assests/icons/players-remove.svg" alt=""> Remove Tag
        </el-button>
      </div>
    </div>
    <!-- Player Times Widget Popover Ends -->

    <!-- Player Times Widget Start -->
    <div class="sidebar-module-main bar-main ">
      <div class="players-round-left">
        <p>Players & Teetimes</p> <span v-if="getTeetimesByRoundID.autoAssigned">
                auto-assigned <img src="~@/assests/icons/verified.svg" alt="">
            </span>
        </div>
        <!-- {{ getTeetimesByRoundID }} -->
        <el-row :gutter="10" class="settings-players-information-row">
            <el-col :xs="24" :sm="24" :md="10" :lg="8" :xl="8">
                <div class="grid-content bg-purple start-info players-time">
                    <p class="player-time-wrap">{{ getTeetimesByRoundID.time }} <span>Teetime</span></p>
                </div>
            </el-col>
            <!-- {{ playersAndTeetimes }} -->
            <el-col :xs="24" :sm="24" :md="12" :lg="16" :xl="16">
                <div class="player-scroll-show grid-content bg-purple start-info players-details">
                    <p v-for="(item,index) in playersAndTeetimes.players" :key="index">
                        {{ item.firstname + " " + item.surname }}
                    </p>
                    <p v-for="(item,index) in playersAndTeetimes.dataDirectoryFields" :key="index">
                        {{ item.value }}
                    </p>
                    <p v-for="(item,index) in playersAndTeetimes.caddies" :key="index">
                        {{ item.value }}
                    </p>
                </div>
            </el-col>
        </el-row>

      <div class="players-values">
        <el-button type="danger" class="remove-player" @click="isShow = !isShow"><img
          src="~@/assests/icons/players-remove.svg" alt=""> Remove
        </el-button>
        <el-button v-on:click="() => {editPlayerAndTeetime()}"  type="success" class="edit-player"><img src="~@/assests/icons/edit.svg" alt="">
          Edit
        </el-button>
      </div>
      <!--  Round Information Widget  Ends -->
    </div>
    <!-- Player Times Widgets Ends -->
  </div>
</template>

<script>
import "../../../assests/css/sidebar-module.css";
import PlayerTeetimeSelect from "../SidebarWidgets/PlayerTeetimeSelect.vue"
import PlayerTimesManualWidget from "../SidebarWidgets/PlayerTimesManualWidget.vue"
import {mapActions, mapGetters, mapMutations} from "vuex";
import {checkVisibility} from '@/utils/helpers';

export default {
  props: {
    playersTeetimesToggle: {
      type:Boolean,
      default:true,
    },
    playerData: {
      type: Object,
      default: null,
    },
    playersAndTeetimesData: {
      type:Object,
      default:null
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {
        this.updateData(newValue)
      }
    },
    playersTeetimesToggle:{
      handler(newValue, oldValue) {
          this.seen=newValue;
      }   
    },
    getWidgetOrder: {
        handler(newValue, oldValue) {
          this.seen=checkVisibility(newValue,"Players and Teetimes");
        }
    },
    playersAndTeetimesData:{
      handler(newValue,oldValue){
        this.playersAndTeetimes=newValue;
      }
    }
  },
  mounted() {
    this.seen=checkVisibility(this.getWidgetOrder,"Players and Teetimes");
    // this.teetimesByRoundID();
    this.getDirectoryFields()
    if(this.getEditBtnStatus){
      this.playerData=this.getPlayerData
      this.teetimesByRoundID();
    }
  },
  beforeDestroy(){
    this.setStatusEditBtn(false);

  },
  computed:{
    ...mapGetters('tagSideBar', ['getWidgetOrder','getTeetimesByCurrentDate','getRoundId','getEditBtnStatus','getPlayerData']),
    getTeetimesByRoundID(){
      return this.playersAndTeetimes;
    },
      getCaddies() {
        const teetimes = this.getTeetimesByCurrentDate;
        const roundId = this.getRoundId;
        const roundData = teetimes.find(teetime => teetime.id === roundId);
        const caddies = roundData ? roundData.caddies : [];
        console.log("Caddies:", caddies); // Log caddies to console
        return caddies;
    }
    
  },
  data() {
    return {
      isShow: false,
      seen: '',
      showPlayerTimesManualWidget:'',
      playerTimesWidget:'',
      playersAndTeetimes:'',
    };
  },
  methods: {
    ...mapMutations('tagSideBar', ['setWidgetCheck','setStatusEditBtn']),
    //-----------UPDATE DATA--------------------------
    async updateData(newData) {
      // await this.teetimesByRoundID();
    },
    // -------- Extract dataDirectoryFields values-------------
    getDirectoryFields(player) {
      if (player && player.dataDirectoryFields) {
        console.log('getDirectoryFields',player.dataDirectoryFields )
          return player.dataDirectoryFields;
      } else {
          return [];
      }
    },
    //----------GET TEETIME BY ROUNDID----------------
    async teetimesByRoundID(){
      let id=this.playerData ? this.playerData.roundId:'';
      try{
        const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/teetimeByRoundId/${id}`);
        if(res){
          this.playersAndTeetimes=res;
        }
        if(!this.playersAndTeetimes){
          this.setWidgetCheck('not-assigned')
         }
      }catch(error){
        console.error('Error fetching teetimes, preserving existing data:', error);
      }
    },
    //-----------REMOVE TEETIME----------------------
    async removeTeetime(){
      this.isShow = !this.isShow;
      const id=this.playerData ? this.playerData.roundId :'';
      try{
       await this.$axios.get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/unassignedTeetimeByRoundId/${id}`)
       this.playersAndTeetimes = {
        players: [],
        dataDirectoryFields: [],
        caddies: [],
        time: '',
       };
        
       this.setWidgetCheck("manual-assigned");
      }catch(err){
      }
    },
    //-----------SET EDIT TEETIME WIDGET-------------
    editPlayerAndTeetime(){
      this.setWidgetCheck("edit");
    },

  },
  components: {PlayerTeetimeSelect,PlayerTimesManualWidget}
}
</script>
<style scoped>
.player-scroll-show::-webkit-scrollbar{
  width: 4px !important; 
}
.player-time-wrap{
color: #FFF;
text-align: center;
font-family: "Barlow Condensed";
font-size: 32px !important;
font-style: normal;
font-weight: 400;
}

.player-time-wrap > span{
color: #FFF;
text-align: center;
font-family: Roboto;
font-size: 12px !important;
font-style: normal;
font-weight: 400;
}
</style>