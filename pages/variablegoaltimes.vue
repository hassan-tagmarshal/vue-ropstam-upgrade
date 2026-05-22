<template>
  <div class="goaltime-table">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <!-- Sub-Head Interactions -->
        <el-row :gutter="10" class="variable-goal-row">
          <div class="w-100 alignment-subhead-active">
            <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="15">
              <div class="grid-content bg-purple goaltime-heading">
                <p> Variable Goal Times </p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="14" :lg="14" :xl="5">
              <div class="grid-content bg-purple-light interaction-breadcrumbs">
                <el-breadcrumb separator-class="el-icon-arrow-right ">
                  <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Marshal </el-breadcrumb-item>
                  <el-breadcrumb-item :to="{ path: '#' }" class="interaction-inner"> Variable Goal Times</el-breadcrumb-item>
                </el-breadcrumb>
              </div>
            </el-col>
          </div>
          <el-col :xs="24" :sm="24" :md="12" :lg="5" :xl="4">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-input @input="performSearch" placeholder="Search Goal Times" style="color: #919191" class="variable-goal-search" v-model="searchOption" v-if="activetab === 1">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="6" :lg="4" :xl="3">
            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <el-button @click="addDialogVisible = true" class="goal-module-add">
                  <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
                  Add New Goal Time
                </el-button>
              </div>
            </div>
          </el-col>
        </el-row>
        <!-- End Sub-Head Interactions -->
        <AddGoalTime :dialogTitle="dialogTitle" @updateGoalTimes="updateGoalTimes" @saveGoalTime="saveNewGoalTime()" @saved="refreshTable()" v-if="addDialogVisible" />
        <!--  Interactions Content -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div>
            <GoalTimesTable :searchOption="searchOption" @reRendered="reRendered" :refreshData="refreshData" :allGoalTimes="filteredGoalTimes" :isLoading="loader"
            :pageSize="pageSize" :totalSize="totalSize" />
          </div>
        </el-col>
        <!-- End Interactions Content -->
      </el-main>
    </el-container>
  </div>
</template>

<script>
import '../assests/css/variablegoaltimes.css'
import HeaderTee from '../components/header/HeaderTee.vue'
import GoalTimesTable from '../components/VariableGoalTimes/GoalTimesTable.vue'
import AddGoalTime from '../components/VariableGoalTimes/AddGoalTime.vue'
import SideBar from '../components/main-menu/SideBar.vue'
import { debounce } from 'lodash'

export default {
  components: {
    HeaderTee,
    GoalTimesTable,
    AddGoalTime,
    SideBar,
  },
  head: {
    title: 'Variable Goal Time',
  },
  data() {
    return {
      refreshData: false,
      addDialogVisible: false,
      dialogTitle: 'New Goal Time',
      name: '',
      searchString: '',
      searchOption: '',
      searchData: '',
      activetab: 1,
      isShow: false,
      addDialogVisible: false,
      allGoalTimes: [],
      pageSize: 10,
      totalSize: 10,
      loader: true,
      LocalData : true,
    }
  },
  created() {
    this.getAllGoalTimes('')
  },
  mounted(){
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
  computed: {
    filteredGoalTimes() {
      return this.allGoalTimes
    },
  },
  methods: {
    //---------------GET ALL GOAL TIMES------------------
    async getAllGoalTimes(searchText) {
      let payLoad = {
        searchString: searchText,
      }
      try {
        this.loader = true
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/goaltime/getAllGoalTimes`, payLoad)
    
        this.allGoalTimes = res.data
        this.totalSize = res.records
      } 
      catch (err) {}
      finally{
        this.loader = false
      }
    },
    debouncedSearch: debounce(function () {
      this.getAllGoalTimes(this.searchOption)
    }, 800),
    //--------------- Add the new goal time to the array------------------
    updateGoalTimes(newGoalTime) {
      this.allGoalTimes.push(newGoalTime)
    },
    //---------------SEARCH GOAL TIMES------------------
    performSearch() {
      this.debouncedSearch()
    },
    //---------------SAVE GOALTIME & CLOSE MODAL----------------
    saveNewGoalTime() {
      this.addDialogVisible = false
    },
    //---------------REFRESH GOALTIME TABLE-------------------
    refreshTable() {
      this.refreshData = true
    },
    reRendered() {
      this.refreshData = false
    },
  },
}
</script>
<style scoped>
::v-deep .el-pager li.active {
  background: #4a4a4a;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}
::v-deep .rectangle .el-input__inner {
  background: #4a4a4a;
  padding: 10px 50px 10px 10px;
  gap: 9px;
  width: 220px;
  height: 40px;
  border-radius: 4px;
}
::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 15px;
  /* height: 18px; */
}
/** ::v-deep .swith-dialog .el-switch__core:after {
    
 height: 14px;
}*/

::v-deep .demo-input-suffix .el-input__inner {
  height: 31px !important;
}

::v-deep .el-input__prefix,
.el-input__suffix {
  top: 3px !important;
}
</style>
