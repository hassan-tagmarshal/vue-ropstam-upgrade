<template>
  <div class="history-table interaction-table">
    <div>
      <p class="geofencebearches-title-table">Geofence Breaches</p>
      <el-table
        v-loading="isLoading"
        element-loading-background="rgba(0, 0, 0, 0.8)"
        :data="displayData ? displayData : []"
        :sort-orders="['ascending', 'descending']"
        style="width: 100%"
        max-height="500"
        stripe
      >

      <!-- Tag Column -->
      <el-table-column prop="tag" show-overflow-tooltip label="Tag" fixed="left" width="100px"
          :sort-orders="['ascending', 'descending']" sortable>

          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="handleSortChange(scope.column)">
              {{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'tag' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']"
                :key="isRotateClassApply" />
            </span>
          </template>


          <template slot-scope="scope">
            <div class="tag-col">
              <!-- Tag with dynamic background color -->
               <div :class="'notification-tag-square'"
               >
                <p class="m-0">{{ scope.row.tag }}</p>
              </div>
            </div>
          </template>
        </el-table-column>


        <el-table-column
          prop="date"
          label="Date"
          width="160px"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass(scope.column.property)"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="time"
          label="Breach Time"
          width="200px"
          :formatter="formatter"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass(scope.column.property)"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="geofenceName"
          label="Geofence Name"
          width="200px"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass(scope.column.property)"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="players[0]"
          label="Player 1"
          width="130px"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column, 1)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass('player1')"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="players[1]"
          label="Player 2"
          width="130"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column, 2)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass('player2')"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="players[2]"
          label="Player 3"
          width="130"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column, 3)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass('player3')"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="players[3]"
          label="Player 4"
          width="130"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column, 4)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass('player4')"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="players[4]"
          label="Player 5"
          width="130"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column, 5)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass('player5')"
            /></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="players[5]"
          label="Player 6"
          width="130"
          :sort-orders="['ascending', 'descending']"
        >
          <template slot="header" slot-scope="scope">
            <span
              @click="handleSortChange(scope.column, 6)"
              style="cursor: pointer"
              >{{ scope.column.label }}
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getArrowClass('player6')"
            /></span>
          </template>
        </el-table-column>

        <!-- <el-table-column label="View" width="90px" fixed="right" class="fixed-column-history" :sort-orders="['ascending', 'descending']">
        <template slot-scope="scope">
          <el-button type="text" size="small" class="interaction-round">
            <NuxtLink :to="'/trackmap/' + scope.row.roundId" target="_blank">View</NuxtLink>
            </el-button>
        </template>
      </el-table-column> -->

       <!-- Action Column -->
       <el-table-column label="Action" width="110">
          <template slot-scope="scope">
            <span v-if="scope.row.roundId">
              <!-- Link to another page -->
              <NuxtLink :to="'/trackmap/' + scope.row.roundId" class="notification-ref" target="_blank">
                {{ scope.row.buttons || 'View' }}
              </NuxtLink>
            </span>
            <span v-else>-</span>
          </template>
        </el-table-column>

      </el-table>
    </div>

    <!-- History Table Ends -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            :total="totalSize"
            @size-change="handleSizeChange($event, data)"
            current-page.sync="1"
            :pager-count="4"
            @current-change="handleCurrentChange"
            :page-size="pageSize"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            layout=" prev, pager, next, sizes"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-col>
  </div>
</template>
<script>
import "../../assests/css/geofencebearches.css";

export default {
  props: {
    tableDataProp: {
      type: Object,
      default: null,
    },
    Loading: Boolean,
    currentSortString: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      isLoading: false,
      displayData: [],
      page: 1,
      pageSize: 10,
      totalSize: 0,
      isRotateClassApply: "",
      changeSortValue: true,
      sortData: {
        prop: "",
        order: "",
      },
    };
  },
  mounted() {
    this.pagintionDropdown();
  },
  watch: {
    tableDataProp: {
      handler(newValue) {
        this.displayData = newValue.data;
        this.totalSize = newValue.totalRecords;
      },
    },
    Loading: {
      handler(newValue) {
        this.isLoading = newValue;
      },
    },
  },
  methods: {
    getArrowClass(columnProperty) {
      const sortState = this.getSortStateFromString(columnProperty);
      
      if (sortState === "asc") {
        return "rotate-arrow-ascending";
      } else if (sortState === "desc") {
        return "rotate-arrow-descending";
      }
      
      return "arrow-neutral";
    },

    getSortStateFromString(columnProperty) {
      if (!this.currentSortString) return "";
      
      const sorts = this.currentSortString.split(',');
      
      for (let sort of sorts) {
        const parts = sort.trim().split(' ');
        if (parts.length === 2) {
          const decodedProp = decodeURIComponent(parts[0]);
          const order = decodeURIComponent(parts[1]);
          
          if (decodedProp === columnProperty) {
            return order;
          }
        }
      }
      
      return "";
    },

    getSortOrder(columnProperty) {
      if (!this.currentSortString) return 0;
      
      const sorts = this.currentSortString.split(',');
      
      for (let i = 0; i < sorts.length; i++) {
        const parts = sorts[i].trim().split(' ');
        if (parts.length === 2) {
          const decodedProp = decodeURIComponent(parts[0]);
          if (decodedProp === columnProperty) {
            return i + 1;
          }
        }
      }
      
      return 0;
    },
    handleSortChange(obj, playerNo) {      
      let columnProperty = obj.property;
      
      if (obj.property.includes("players") && playerNo) {
        columnProperty = `player${playerNo}`;
      }
      
      const currentState = this.getSortStateFromString(columnProperty);
      
      let nextOrder = "";
      if (currentState === "") {
        nextOrder = "ascending";
      } else if (currentState === "asc") {
        nextOrder = "descending";
      } else if (currentState === "desc") {
        nextOrder = "";
      }
      
      this.sortData = {
        prop: columnProperty,
        order: nextOrder
      };
      
      if (nextOrder !== "") {
        this.isRotateClassApply = columnProperty;
      } else {
        this.isRotateClassApply = "";
      }
      
      this.$emit("sortingData", this.sortData);
    },
    handleCurrentChange(val) {
      this.page = val;
      let data = {
        page: this.page,
        pageSize: this.pageSize,
      };
      this.$emit("paginationData", data);
    },
    handleSizeChange(val = 10) {
      this.pageSize = val;
      let data = {
        page: this.page,
        pageSize: this.pageSize,
      };
      this.$emit("paginationData", data);
      this.pagintionDropdown();
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
      this.$nextTick(() => {
        this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`;
        document
          .querySelectorAll(".el-select-dropdown__item")
          .forEach((cur) => {
            if (cur.childNodes[0].innerHTML != undefined) {
              cur.childNodes[0].innerHTML =
                cur.childNodes[0].innerHTML.split("/")[0];
            }
          });
      });
    },
  },
};
</script>
<style scoped>
.rotate-arrow-accending {
  transform: rotate(0deg);
}
.rotate-arrow-decending {
  transform: rotate(180deg);
}
.geofencebearches-title-table {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  margin: 0px 10px !important;
  padding: 10px 13px;
  border-bottom: 0.5px solid #4a4a4a;
}
.fixed-column-history .btn {
  background-color: transparent !important;
}
::v-deep .el-pager li.active {
  background: #4a4a4a;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}
::v-deep .el-table__header-wrapper {
  overflow: visible !important;
  border-right: 0.5px solid #4a4a4a !important;
}
.rotate-arrow-accending {
  transform: rotate(0deg);
}
.rotate-arrow-decending {
  transform: rotate(180deg);
}
.margin-left-arrow {
  margin-left: 8px;
  transition: transform 0.2s ease;
  width: 14px;
}
.sort-indicator-wrapper {
  display: inline-flex;
  align-items: center;
  margin-left: 8px;
}
.sort-order-badge {
  background-color: #89bf40;
  color: white;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 4px;
  font-weight: bold;
}
.arrow-neutral {
  transform: rotate(90deg);
  opacity: 0.1;
}

.rotate-arrow-ascending {
  transform: rotate(0deg);
  opacity: 1;
}

.rotate-arrow-descending {
  transform: rotate(180deg);
  opacity: 1;
}

/* Hover effects */
.alerts-table-header:hover .arrow-neutral {
  opacity: 0.7;
}

.history-table th.el-table_1_column_11.is-leaf.el-table__cell .cell {
  visibility: hidden;
}
.table-title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  margin: 0px 10px !important;
  padding: 10px 13px;
  border-bottom: 0.5px solid #4a4a4a;
}

/* Vertical Scrollbar */
::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  /* height: 3px !important; */
}

/* Move only tbody delete cell (not header cell) so that horizontal scrollbar could be seen */
::v-deep .el-table__row td:last-child {
  right: 8px;
}

.notification-tag-square {
  background-color: rgb(137, 191, 64);
  color: white;
  width: 23.438px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid white;
}

.notification-ref {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  text-decoration: none;
  color: #89bf40;
  background-color: transparent !important;
}

</style>
