<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <!-- Sub-Head Interactions -->
        <el-row :gutter="10" class="interaction-row mt-4">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="14">
            <div class="w-100 alignment-subhead-active">
              <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
                <div class="grid-content bg-purple interaction-heading">
                  <p v-if="activetab === 1">Interaction History</p>
                  <p v-if="activetab === 2">Interaction Template</p>
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="10" :lg="5" :xl="5" class="no_padding" style="margin-right: 40px">
            <div class="grid-content bg-purple-light d-flex justify-content-end">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">Marshal </el-breadcrumb-item>
                <el-breadcrumb-item class="interaction-inner" v-if="activetab === 1"> Interaction History</el-breadcrumb-item>
                <el-breadcrumb-item class="interaction-inner" v-if="activetab === 2"> Interaction Template</el-breadcrumb-item>
              </el-breadcrumb>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input @keyup.native="searchHistory" placeholder="Search History" class="interaction-search" v-model="searchOption" v-if="activetab === 1">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
                <el-input @keyup.native="searchTemplates" placeholder="Search Templates" class="interaction-search" v-model="searchTemplatesForm.searchString" v-if="activetab === 2">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
        </el-row>
        <!-- End Sub-Head Interactions -->
        <!--  Interactions Content -->
        <el-row :gutter="10" class="interaction-row">
          <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="14">
            <div class="grid-content bg-purple interaction-heading">
              <div class="d-flex interact-tab tabs">
                <el-button class="interaction-tab-btn" v-on:click="activetab = 1" v-bind:class="[activetab === 1 ? 'active-table' : '']">History</el-button>
                <el-button class="interaction-tab-btn" v-on:click="activetab = 2" v-bind:class="[activetab === 2 ? 'active-table' : '']">Templates</el-button>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="3" :xl="5" class="p-0" style="margin-right: 40px">
            <div class="grid-content bg-purple-light d-flex justify-content-end">              
              <VueJsonToCsv
                v-if="activetab === 1"
                :json-data="this.CsvData?.length ? this.CsvData : [{ Message: 'No Data Found' }]"
                :labels="csvLabels"
                @success="(val) => handleSuccess(val)"
                @error="(val) => handleError(val)">
                <el-button  :disabled="disCsvBtn" class="interaction-csv m-0" type="file">
                  <img src="~@/assests/icons/upload-csv.svg" alt="" />
                  Export CSV
                </el-button>
              </VueJsonToCsv>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5">
            <div class="grid-content bg-purple-light" v-if="activetab === 1">
              <calenderInteractions @updateLoader="loader = $event" @disableCsvBtn="setExportBtn" />
            </div>
          </el-col>
        </el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div v-if="activetab === 1" class="tabcontent">
            <HistoryTable :isLoading="loader" @setData="setPaginatedData" @sortingData="setSorting" />
          </div>
          <div v-if="activetab === 2" class="tabcontent">
            <TemplateTable />
          </div>
        </el-col>
        <!-- End Interactions Content -->
      </el-main>
    </el-container>
    <!-- Page Header Start -->
    <!-- Page Header End -->
  </div>
</template>

<script>
import VueJsonToCsv from 'vue-json-to-csv'
import HistoryTable from '../components/interactions/HistoryTable.vue'
import TemplateTable from '../components/interactions/TemplateTable.vue'
import '../assests/css/interactions.css'
import HeaderTee from '../components/header/HeaderTee.vue'
import { mapGetters } from 'vuex';

import SideBar from '../components/main-menu/SideBar.vue'
import calenderInteractions from '../components/interactions/CalenderInteractions.vue'
import TabBarInteractions from '../components/interactions/TabBarInteractions.vue'
import { todaysDate } from '@/utils/helpers'
import { reactive } from 'vue'

export default {
  // auth: false,
  head: {
    title: 'Tagmarshal Interactions',
  },
  async mounted() {
    await this.getDefaultData()
    await this.$store.dispatch('interactions/saveTemplatesList')
    // await this.$store.dispatch('interactions/saveInteractionsHistoryList', this.getInteractionsDates)
  },
  created(){
     const vm = this;
    window.onload = function() {
    if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
        }
    }
    if(this.LocalData == false){
      this.$store.commit('mapDashboard/commitAllowLocalSidebarData',false);
    }
  },
   watch: {
    'marshalNoteHistory' : {
      handler(newValue){
        this.interactionsHistoryList(newValue);
      }
    }
  },
  computed: {
    ...mapGetters({
      marshalNoteHistory: 'interactions/getMarshalNoteHistory'
    }),
    // interactionsHistoryList() {
    //   let res = this.$store.getters['interactions/getInteractionsHistoryList']
    //   if (res?.data?.length > 0 ){
    //     this.disCsvBtn = false;
    //   }
    //   return res.data;
    // },
    getInteractionsDates() {
      return this.$store.getters['interactions/getInteractionsDates']
    },
    getMarshalNoteHistory() {
      return this.$store.getters['interactions/getMarshalNoteHistory']
    },
    getPageDataSorting() {
      return this.$store.getters['interactions/getPageSortData']
    },
    csvLabels() {
      const titleMap = {
        tag: 'Tag',
        startTime: 'Start Time',
        noteTime: 'Note Time',
        marshal: 'Marshal',
        roundTime: 'Round Time',
        type: 'Type',
        note: 'Note',
        Player1: 'Player 1',
        Player2: 'Player 2',
        Player3: 'Player 3',
        Player4: 'Player 4',
        Player5: 'Player 5',
        Player6: 'Player 6',
        PlayerType: 'Player Type',
        Gender: 'Gender',
        Handicap: 'Handicap'
      };
      if (!this.CsvData || !this.CsvData.length) return {};
      const keys = Object.keys(this.CsvData[0]);
      const labels = {};
      keys.forEach(key => {
        labels[key] = { title: titleMap[key] || key };
      });
      return labels;
    }
  },
  data: () => ({
    LocalData : true,
    timeOut : null,
    interactionsDates: reactive({
      startDate: '',
      endDate: '',
    }),
    searchTemplatesForm: reactive({
      searchString: '',
    }),
    searchOption: '',
    showCreditCard: true,
    activetab: 1,
    isShow: false,
    loader: true,
    page : 1,
    records : 10,
    sortDefault: "asc",
    disCsvBtn : true,
    CsvData : []
  }),
  methods: {
    interactionsHistoryList(data) {
      this.disCsvBtn = true;
      let res = data;
      if(res?.length > 0){
        let csvstring = res.toString();
         // Split the CSV string into rows
      const rows = csvstring.trim().split('\n')
      // Extract headers from the first row and remove spaces
      const headers = rows.shift().split(',').map(header => header.trim().replace(/\s+/g, ''))
      // Initialize an array to store the result objects
      const result = []
      // Process each row
      rows.forEach(row => {
          // Split each row into values
          const values = row.split(',')
          // Create an object with headers as keys and values as values
          const obj = {}
          headers.forEach((header, index) => {
              obj[header] = values[index] ? values[index].trim() : ''
          });
          // Push the object to the result array
          result.push(obj)
      })
       this.disCsvBtn = false;
       this.CsvData = result;
      }
    },
    setExportBtn(val){
      this.disCsvBtn = val;
    },
    // Set the sorting Data
    async setSorting(obj){
      let order = "";
      if (obj.order === "ascending" || obj.order == "asc") {
        order = "asc";
      } else if (obj.order === "descending" || obj.order == "desc") {
        order = "desc";
      }
      let prop = obj.prop;
      let sorted = encodeURIComponent(prop) + " " + encodeURIComponent(order);
      this.sortDefault = sorted;
      this.$store.state.sortInteractionData = this.sortDefault;
       await this.$store.dispatch('interactions/saveInteractionsHistoryList',this.getInteractionsDates)
    },
    // Set the Pagination data
    setPaginatedData(val){
      if(val.page){
        this.page = val.page;
      }
      if(val.records){
        this.records = val.records;
      }
      this.getDefaultData();
    },
    //----------------DEFAULT DATA TO BE DISPLAYED----------------------
    async getDefaultData() {
      this.loader = true
      this.interactionsDates.startDate = this.getPageDataSorting.startDate;
      this.interactionsDates.endDate = this.getPageDataSorting.endDate;
      this.interactionsDates.page = this.page;
      this.interactionsDates.records = this.records;
      this.interactionsDates.sort = this.sortDefault;
      await this.$store.dispatch('interactions/saveInteractionsDates', this.interactionsDates)
      await this.$store.dispatch('interactions/saveInteractionsHistoryList', this.getInteractionsDates)
      this.loader = false;
      if(this.getInteractionsDates.startDate !='' || this.getInteractionsDates.endDate !='' ){
          let date = {
        startDate : this.getInteractionsDates.startDate,
        endDate : this.getInteractionsDates.endDate
      }
        await this.$store.dispatch('interactions/exportMarshalNoteHistory',date);
     }
    },
    // ------------------------Search Templates-----------------------------
    searchTemplates() {
      clearInterval(this.timeOut);
      this.timeOut = setTimeout(()=>{
        this.callInteractionApi();
      },2000)
    },
    // ------------------------Search History-----------------------------
    searchHistory() {
      clearInterval(this.timeOut);
      this.timeOut = setTimeout(()=>{
        this.callInteractionApi();
      },2000)
    },
    callInteractionApi(){
      let searchData = this.activetab == '2' ? this.searchTemplatesForm : this.searchOption 
      this.$store.dispatch('interactions/saveInteractionsDates', {...this.interactionsDates, page: 1})
       this.$store.dispatch('interactions/searchHistory', searchData)
    },
    toggle() {
      this.showCreditCard = !this.showCreditCard
    },
    exportCSV() {
      this.$store.dispatch('interactions/saveInteractionsHistoryList', this.getInteractionsDates)
    },
    handleSuccess(val) {},
    handleError(val) {},
  },
  components: {
    HeaderTee,
    calenderInteractions,
    TabBarInteractions,
    HistoryTable,
    TemplateTable,
    VueJsonToCsv,
    SideBar,
  },
}
</script>
<style scoped>
.interaction-csv:disabled{
  background: #89bf40 !important;
    border-radius: 4px !important;
    width: 144px !important;
    border: none !important;
    color: #fff !important;
}
.no_padding {
  padding-right: 0 !important;
  padding-left: 0 !important;
}
</style>
