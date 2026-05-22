<template>
    <div class="devices-table">
      <!-- Devices Table Starts -->
      <el-table :data="getDevicesList" :default-sort="{ order: 'ascending' }" style="width: 100%;" 
         stripe @sort-change="handleSortChange" @row-click="handleRowClick">      
       
        <el-table-column prop="tag" label="Tag Number" width="120px" class="tag-fixed-column text-center" :sortable="devicesDataLoaded" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="tag-icon">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg"
                alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'tag' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
          <template slot-scope="scope">
            <span class="device-tag" 
              :style="{ backgroundColor: scope.row.tag.color,
               borderRadius: scope.row.tag.isCart ? '0' : '50% !important'}">
               {{ scope.row.tag.tag }}
              </span>
          </template>
        </el-table-column>
  
        <el-table-column prop="class" :sortable="devicesDataLoaded" label="Class" width="120px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
              :class="[isRotateClassApply == 'class' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </template>
        </el-table-column>
  
        <el-table-column prop="type" :sortable="devicesDataLoaded" label="Type" width="120px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
              :class="[isRotateClassApply == 'type' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </template>
        </el-table-column>

        <el-table-column prop="unreadCount" :sortable="devicesDataLoaded" label="" width="50px" :sort-orders="['ascending', 'descending']" :class-name="[activetab == 'broadcast' ? 'broadcast-table' : 'individual-table']">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class-name="margin-left-arrow"
              :class="[isRotateClassApply == 'battery.level' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </template>
          <template slot-scope="scope">
                <div v-if="scope.row.unreadCount>0" class="envelope-container">
                    <img :src="envlop" :style="iconStyle" class="envelope-img">
                    <div class="messages-flag">
                        <p class="messages-count">{{ scope.row.unreadCount }}</p>
                    </div>
                </div>
          </template>
        </el-table-column>
        <template v-if="activetab==='broadcast'">
          <el-table-column  prop="selected"  label="" width="40px" class-name="broadcast-last-col">
            <template slot="header" slot-scope="scope">
              <span>{{ scope.column.label }} </span>
                <input v-model="selectAllDevices" @click="selectAll,commitIsAllSelected(!selectAllDevices)" type="checkbox"  class="custom-checkbox header-checkbox">
            </template>
            <template slot-scope="scope">
              <input @click="selectDevice(scope.row)" :checked="scope.row.selected" type="checkbox" class="custom-checkbox row-checkbox">
            </template>
          </el-table-column>
        </template>
        
      </el-table>
    </div>
  </template>
  
  <script>
  import { cloneDeep } from 'lodash-es'
  import { mapMutations , mapGetters} from 'vuex'

  export default {
    watch:{
      activetab:{
         handler(newVal,oldVal){
          this.removeClickEffect();
          this.$emit('deviceSelected', null);
          this.removeChecked();
          this.selectAllDevices=false;
          this.commitSelectedTags([])
          this.commitIsAllSelected(false)
        }
      },
      getisAllSelected:{
        handler(newVal,oldVal){
          this.selectAll()
        }
      },

      getSelectedTags:{
          handler(newVal,oldVal){
            if(newVal){
              this.deviceSelectedFromBroadCast(newVal,oldVal)
            }
          }
      },

    },
    props: {
        activetab: {
            type: String
        } 
    },
    mounted() {
      this.getDevices();
    },
    //-------------REFRESH EVERY 5 Mins-------------
    created() {
      this.pollingInterval = setInterval(async () => {
       await this.getDevices();
      },  30000)
    },
    beforeDestroy(){
      if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
      }
    },
    computed: {
      ...mapGetters('twowaymessages', ['getisAllSelected','getSelectedTags']),
      getNewClass(){
        return this.newClass;
      },
      getDevicesList(){
        return this.devicesList;
      }
    },
    data() {
      return {
        pollingInterval : null, 
        devicesDataLoaded:false,
        selectedTags:[],
        hideCol:'',
        selectAllDevices:false,
        newClass:'green-border',
        selectedRowIndex: null,
        customClassName: '',
        envlop: require('../../assests/icons/mail.svg'),
        iconStyle: {
            color: 'white',
            width: '17px',
            height: '17px',
            margin:'5px',
        },
        devicesList:null,
        devicesData: [
            {
                'id':1,
                'tag':1,
                'class':'Cart',
                'type':'7 Inch',
                'selected':false,
            },
            {
                'id':2,
                'tag':23,
                'class':'Cart',
                'type':'8 Inch',
                'selected':false,
            },
            {
                'id':3,
                'tag':39,
                'class':'Walker',
                'type':'King Kong 3',
                'selected':false,
            },
            {
                'id':4,
                'tag':21,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':5,
                'tag':19,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':6,
                'tag':16,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':7,
                'tag':77,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':8,
                'tag':11,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':9,
                'tag':12,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':10,
                'tag':42,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':11,
                'tag':43,
                'class':'Walker',
                'type':'10 Inch',
                'selected':false,
            },
            {
                'id':12,
                'tag':11,
                'class':'Cart',
                'type':'10 Inch',
                'selected':false,
            }
        ],
        isRotateClassApply: '',
      }
    },
    methods: {
      ...mapMutations('twowaymessages', ['commitIsAllSelected','commitSelectedTags']),

      //-------------GET DEVICES--------------
      async getDevices(order=null,prop=null){
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/messaging/devices`;
        let sortString='';
        if(order!=null && prop!=null){
          sortString=prop+'+'+order
        }else{
          sortString='tag+asc';
        }
        const params = {sort: sortString };
        try{
        const response = await this.$axios.$get(url, { params });
        this.devicesList=response
        this.devicesDataLoaded=true;
         let id = this.$route.query.notify;
         if (id){
            const filteredData = response.filter(item => item.tag.tag == "6");
            this.$emit('deviceSelected', filteredData[0]);
          
         }
         let tag = this.$route.query.tag;
         if(tag){
          const filteredData = response.filter(item => item.tag.tag == tag);
          
          if (filteredData.length > 0) {
            this.$emit('deviceSelected', filteredData[0]);
            this.highlightSelectedRow(filteredData[0], response);
          } else {
            const tagLower = tag.toLowerCase();
            const caseInsensitiveMatch = response.find(item => 
              item.tag.tag.toLowerCase() === tagLower);
              
            if (caseInsensitiveMatch) {
              this.$emit('deviceSelected', caseInsensitiveMatch);
              this.highlightSelectedRow(caseInsensitiveMatch, response);
            }
          }
         }
        }catch(error){
        }
      },

      //------------SORTING-------------
      handleSortChange(obj) {
        this.isRotateClassApply = obj.order == 'ascending' ? obj.prop : ''
        if(obj.order==null){
          return 
        }
        const order = obj.order === 'ascending' ? 'asc' : 'desc';
        const prop = obj.prop;
        this.getDevices(order, prop);
      },

      //-------------SELECT SINGLE DEVICE---------
      selectDevice(device){
          if (!this.devicesDataLoaded) return;
          const index = this.selectedTags.findIndex(item => item.id===device.id);
          if (index === -1) {
              this.selectedTags.push(device);
          } else {
              this.selectedTags.splice(index, 1);
          }
          this.commitSelectedTags(cloneDeep(this.selectedTags))
      },

      //-------------SELECT ALL DEVICES---------
      async selectAll(){
        if (!this.devicesDataLoaded) return;
        if(this.selectAllDevices==false){
          this.devicesList && this.devicesList.filter((item)=>{
            item.selected=true
          })
          this.commitSelectedTags(cloneDeep(this.devicesList))
          this.selectAllDevices=true
        }else{
          this.devicesList && this.devicesList.filter((item)=>{
            item.selected=false
          })
          this.commitSelectedTags([])
          this.selectAllDevices=false
        }
        this.$forceUpdate();
      },

      //-------------HIGHLIGHT SELECTED ROW---------
      highlightSelectedRow(selectedItem, responseData) {
        this.$nextTick(() => {
          const previousClickedRows = document.querySelectorAll('.el-table__row.clicked-row');
          previousClickedRows.forEach(row => {
            row.classList.remove('clicked-row');
            row.style.border = '';
          });
          
          const rows = document.querySelectorAll('.el-table__row');
          rows.forEach((row, index) => {
            if (index === responseData.indexOf(selectedItem)) {
              row.classList.add('clicked-row');
              row.style.border = '10px solid green';
              row.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          });
        });
      },

      //-------------REMOVE CHECKED---------
      async removeChecked(){
        if(this.devicesList!=null){
          this.devicesList.filter((item)=>{
            item.selected=false
          })
        }
      },

      deviceSelectedFromBroadCast(newVal,oldVal){
        this.selectedTags = this.selectedTags.filter(selectedItem => {
            return newVal.some(newItem => newItem.id === selectedItem.id);
        });

        // Add items from newVal that are not already in selectedTags
        newVal.forEach(newItem => {
            if (!this.selectedTags.some(selectedItem => selectedItem.id === newItem.id)) {
                this.selectedTags.push(newItem);
            }
        });

        this.devicesList.forEach(device => {
            const isSelected = this.selectedTags.some(tag => tag.id === device.id);
            device.selected = isSelected;
        });
        this.$forceUpdate()
      },

      //-------------UNSELECT------------------
      removeClickEffect(){
        if(this.activetab=='broadcast'){
          const clickedRows = document.querySelectorAll('.el-table__row.clicked-row');
          clickedRows.forEach(row => {
              row.classList.remove('clicked-row');
              row.style.border = '';
          });
          return;
        }
      },
      
      //-------------SELECT DEVICE / OPEN CHAT------------------
      handleRowClick(row, column, event) {
        if(this.activetab=='broadcast'){
          return;
        }
        this.$emit('deviceSelected', row);
        this.highlightSelectedRow(row, this.devicesList);
        
        if (window.innerWidth <= 768) {
          this.$nextTick(() => {
            const messageBox = document.querySelector('.messages-tab');
            if (messageBox) {
              messageBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
      }
    },
    components: {},
  }
  </script>
  <style scoped>
::v-deep .el-table__body{
  padding-right:10px;
  padding-bottom: 20px;
  height: 90vh !important;
}
::v-deep .el-table__body-wrapper{
  height: 90vh !important;
  overflow-y: scroll !important;
}
@media (min-width: 1400px) and (max-width: 2175px) {
  .el-table{
    min-height:78.5vh !important;
  }
  ::v-deep .el-table__body-wrapper{
  height: 68vh !important;
  }
  ::v-deep .el-table__body{
    height: 68vh !important;
  }
}

::v-deep .clicked-row > .el-table_1_column_1{
    border-left: 1px solid  #89BF40 !important; 
    border-top: 1px solid  #89BF40 !important; 
    border-bottom: 1px solid  #89BF40 !important; 
}
::v-deep .clicked-row > .el-table_1_column_2, 
::v-deep .clicked-row > .el-table_1_column_3
{
    border-top: 1px solid  #89BF40 !important; 
    border-bottom: 1px solid  #89BF40 !important; 
}
::v-deep .clicked-row > .el-table_1_column_4{
    border-top: 1px solid  #89BF40 !important; 
    border-bottom: 1px solid  #89BF40 !important; 
    border-right: 1px solid  #89BF40 !important; 
}
::v-deep .el-table__row > .individual-table{
 margin-right:12px !important;   
}
::v-deep .el-table__row .el-table_1_column_4{
  height: 50px !important;
}
::v-deep .el-table thead .el-table_1_column_4 .cell{
  height: 21px;
}
::v-deep .el-table thead .el-table_1_column_4 .cell img{
  height: 6px;
  margin-top: 9px;
}


.custom-checkbox {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 26px;
  height: 26px;
  background-color: transparent;
  border: 2px solid #4A4A4A;
  border-radius: 5px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  position: relative;
}
.row-checkbox{
    margin-left:10px !important;
}

::v-deep .el-table thead .broadcast-last-col .cell {
  /* margin-left: -23px !important; */
  display: contents !important;
}
::v-deep .el-table tbody .broadcast-last-col .cell {
  display: contents !important;
}

.custom-checkbox:checked {
  background-color: #89BF40;
}
.custom-checkbox:checked {
  border-color: #89BF40;
}
.custom-checkbox:checked::before {
  /* content: '✔'; */
  content: '\2713';
  color: white;
  font-size: 16px;
  line-height: 1;
  text-align: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); 
}
.custom-checkbox:hover {
  border-color: #4A4A4A;
}
.custom-checkbox:disabled {
  background-color: #ddd;
  border-color: #ccc;
  cursor: not-allowed;
}


.el-table{
    padding-left: 17px;
    padding-right: 17px;
    padding-top: 10px;
    min-height:85vh;
    margin-bottom:6%;
}
::v-deep .el-table__body .el-table__cell{
    font-size: 14px !important;
    font-family: 'Roboto';
    font-weight: 400;
    line-height: 14px;
}
::v-deep .el-table__body .el-table_1_column_4{
    display: flex !important;
    justify-content: center !important;
}
.envelope-container {
  margin-top: 3px;
  position: relative;
  display: inline-block;
}

.envelope-img {
  display: block; 
}

.messages-flag {
  display: inline-block; 
  top: -3px;
  right: -8px !important; 
  width: 17px; 
  height: 17px; 
  background-color: #e93939;
  border-radius: 50%; 
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10 !important; 
  padding-top: 14px !important;
}

.messages-count {
  color: white;
  font-size: 12px; 
}

.device-tag {
    background: #89bf40;
    border: 1px solid #ffffff;
    font-family: "Barlow Condensed";
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 500;
    font-size: 13px;
    border-radius: 1px !important;
    height: 23px;
    width: 23px;
    text-align: center;
    text-transform: uppercase;
    border-radius: 1px;
    color: #ffffff;
    margin-left: 5px !important;
}
.tag-icon {
    width: 85%;
    display: flex;
    justify-content: space-between;
    margin-right: 5px;
  }

 
  .margin-left-arrow {
    margin-left: 8px;
    width: 14px;
  }
  
  .rotate-arrow-accending {
    transform: rotate(0deg);
  }
  
  .rotate-arrow-decending {
    transform: rotate(180deg);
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
  
  .margin-left-arrow {
    margin-left: 8px;
  }
  
  .rotate-arrow-accending {
    transform: rotate(0deg);
  }
  
  .rotate-arrow-decending {
    transform: rotate(180deg);
  }
  
  ::v-deep .el-table__body-wrapper.is-scrolling-none::-webkit-scrollbar {
    width: 4px !important;
  }
  
  .table-container::-webkit-scrollbar {
    width: 5px;
    height: 9px;
  }
  
  ::v-deep .el-table thead.is-group th.el-table__cell {
    background: #222222;
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
  
    color: #ffffff;
  }
  
  ::v-deep .el-table__fixed-right {
    right: 4px !important;
    top: 0px !important;
    margin-bottom: 7px !important;
  }
  
  ::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
    width: 4px !important;
    height: 6px !important;
  }
  
  ::v-deep .el-table--border th.el-table__cell,
  .el-table__fixed-right-patch {
    border-bottom: 0.5px solid #4a4a4a;
    border-right: none;
  }
  
  .el-table--border,
  .el-table--group {
    border: none;
  }</style>
  