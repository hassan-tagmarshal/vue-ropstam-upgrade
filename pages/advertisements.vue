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
        <el-row :gutter="10" class="variable-goal-row">
          <div class="w-100 alignment-subhead-active">
            <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="15">
              <div class="grid-content bg-purple goaltime-heading">
                <p>Advertisement</p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="14" :lg="14" :xl="5">
              <div
                class="grid-content bg-purple-light interaction-breadcrumbs pt-2 px-4"
              >
                <el-breadcrumb separator-class="el-icon-arrow-right ">
                  <el-breadcrumb-item
                    :to="{ path: '#' }"
                    class="interaction-breadcrumbs"
                    >Administrator
                  </el-breadcrumb-item>
                  <el-breadcrumb-item
                    :to="{ path: '#' }"
                    class="interaction-inner"
                    >Adverts</el-breadcrumb-item
                  >
                </el-breadcrumb>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="6" :lg="4" :xl="3">
              <div class="grid-content bg-purple-light">
                <div class="demo-input-suffix">
                  <el-button
                    @click="addDialogVisible = true"
                    class="goal-module-add add-advertisement-btn"
                  >
                    <img
                      :src="require('@/assests/icons/add.svg')"
                      alt="Save Icon"
                      class="save-icon"
                    />
                    <div class="add-advert-text">Add New Advert</div>
                  </el-button>
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
        <AddAdvertisement
          v-if="addDialogVisible"
          @updateGoalTimes="updateGoalTimes"
          @saveGoalTime="saveNewGoalTime()"
          @saved="refreshTable()"
          @closeModal="closeModal()"
        />
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div>
            <AdvertisementTable
              :allGoalTimes="allAdvertisement"
              :isLoading="loader"
              @reloadTable="getAllAdvertisement()"
              @reRendered="reRendered"
              :refreshData="refreshData"
              :paginationData="getPaginationData"
              @callFetchData="getAllAdvertisement()"
              @callNextRecord="SetCurrentValue"
              @setPageData="SetPageSize"
              @sortData="setSortData"
            />
          </div>
        </el-col>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import "../assests/css/variablegoaltimes.css";
import HeaderTee from "../components/header/HeaderTee.vue";
import AdvertisementTable from "../components/advertisement/advertisementTable.vue";
import SideBar from "../components/main-menu/SideBar.vue";
import AddAdvertisement from "../components/advertisement/AddAdvertisement.vue";
export default {
  data() {
    return {
      isShow: false,
      allAdvertisement: "",
      searchOption: "",
      refreshData: false,
      addDialogVisible: false,
      paginationData: {},
      pageSize: 10,
      sortDefault: "asc",
      loader: true,
      LocalData : true,
    };
  },
  components: {
    HeaderTee,
    SideBar,
    AdvertisementTable,
    AddAdvertisement,
  },
  mounted() {
    
  },
  beforeDestroy() {},
  computed: {
    filteredAdvertisement() {
      return this.allAdvertisement;
    },
    getPaginationData() {
      return this.paginationData;
    },
  },
  created() {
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
    // this.getAllAdvertisement("");
    
  },
  methods: {
    setSortData(obj) {
      let order = "";
      if (obj.order === "ascending" || obj.order == "asc") {
        order = "asc";
      } else if (obj.order === "descending" || obj.order == "desc") {
        order = "desc";
      }
      let prop = obj.prop;
      let sorted = encodeURIComponent(prop) + " " + encodeURIComponent(order);
      this.sortDefault = sorted;
      this.getAllAdvertisement();
    },
    SetPageSize(val) {
      this.pageSize = val;
      this.getAllAdvertisement();
    },
    SetCurrentValue(val) {
      this.paginationData.currentPage = val;
      this.getAllAdvertisement();
    },
    //---------------SAVE GOALTIME & CLOSE MODAL----------------
    saveNewGoalTime() {
      this.addDialogVisible = false;
    },
    //---------------REFRESH GOALTIME TABLE-------------------
    refreshTable() {
      this.refreshData = true;
    },
    //--------------- Add the new goal time to the array------------------
    updateGoalTimes(newGoalTime) {
      this.addDialogVisible = false;
      this.getAllAdvertisement();
    },
    closeModal() {
      this.addDialogVisible = false;
    },
    //---------------GET ALL Advertisement------------------
    async getAllAdvertisement() {
      this.loader = true;
      try {
        const currentData = this.paginationData.currentPage;
        const pageSize = this.pageSize;
        const params = {
          page: currentData,
          records: pageSize,
          sort: this.sortDefault,
        };
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/advertisements`,
          { params }
        );
        if(res){
          this.paginationData.currentPage = res.currentPage;
          this.paginationData.pages = res.pages;
          this.paginationData.totalRecords = res.totalRecords;
          this.allAdvertisement = res.advertisements;
          this.loader = false;
        }
        
      } catch (err) {
        console.log("ERRoR", err);
      }
     
    },
    //  debouncedSearch: debounce(function () {
    //   this.getAllAdvertisement(this.searchOption)
    // }, 800),
    //---------------SEARCH GOAL TIMES------------------
    performSearch() {
      this.debouncedSearch();
    },
    //---------------REFRESH GOALTIME TABLE-------------------
    refreshTable() {
      this.refreshData = true;
    },
    reRendered() {
      this.refreshData = false;
    },
  },
};
</script>

<style scoped>
.add-advertisement-btn {
  height: 28px !important;
  width: 149px;
}
.add-advert-text {
  font-family: Roboto;
  font-size: 14px;
  line-height: 19.6px;
}
</style>