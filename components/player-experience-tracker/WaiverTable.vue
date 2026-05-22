<template>
  <div class="main-table-message-flow">
    <el-table :data="dummyData" stripe :default-sort="{ prop: 'tag', order: 'ascending' }">
      <!-- Tag Column -->
      <el-table-column prop="tag" label="Tag" width="70" :sort-orders="['ascending', 'descending']" sortable>
        <template slot="header" slot-scope="scope">
          <span class="alerts-table-header" @click="toggleClass('tag')">
            {{ scope.column.label }}
            <img src="~@/assests/icons/arrow-interactions.svg" alt="Sort Icon" class="margin-left-arrow"
              :class="isRotateClassApply === 'tag' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
          </span>
        </template>
        <template slot-scope="scope">
          <div :class="scope.row.tag.isCart ? 'notification-tag-square' : 'notification-tag-circle'"
            :style="{ backgroundColor: scope.row.tag.color }">
            <p class="m-0">{{ scope.row.tag.number }}</p>
          </div>
        </template>
      </el-table-column>

      <!-- Date Column -->
      <el-table-column prop="date" label="Date" width="150" :sort-orders="['ascending', 'descending']" sortable>
        <template slot="header" slot-scope="scope">
          <span class="alerts-table-header" @click="toggleClass('date')">
            {{ scope.column.label }}
            <img src="~@/assests/icons/arrow-interactions.svg" alt="Sort Icon" class="margin-left-arrow"
              :class="isRotateClassApply === 'date' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
          </span>
        </template>
      </el-table-column>

      <!-- Other Columns -->
      <el-table-column prop="name" label="Name" width="100" :sort-orders="['ascending', 'descending']" sortable>
        <template slot="header" slot-scope="scope">
          <span class="alerts-table-header" @click="toggleClass('name')">
            {{ scope.column.label }}
            <img src="~@/assests/icons/arrow-interactions.svg" alt="Sort Icon" class="margin-left-arrow"
              :class="isRotateClassApply === 'name' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
          </span>
        </template>
      </el-table-column>

      <el-table-column prop="phoneNumber" label="Phone Number" width="100" :sort-orders="['ascending', 'descending']"
        sortable>
        <template slot="header" slot-scope="scope">
          <span class="alerts-table-header" @click="toggleClass('phoneNumber')">
            {{ scope.column.label }}
            <img src="~@/assests/icons/arrow-interactions.svg" alt="Sort Icon" class="margin-left-arrow"
              :class="isRotateClassApply === 'phoneNumber' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
          </span>
        </template>
      </el-table-column>

      <el-table-column prop="email" label="Email" width="100" :sort-orders="['ascending', 'descending']" sortable>
        <template slot="header" slot-scope="scope">
          <span class="alerts-table-header" @click="toggleClass('email')">
            {{ scope.column.label }}
            <img src="~@/assests/icons/arrow-interactions.svg" alt="Sort Icon" class="margin-left-arrow"
              :class="isRotateClassApply === 'email' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
          </span>
        </template>
      </el-table-column>

      <el-table-column prop="zipCode" label="Zip Code" width="400" :sort-orders="['ascending', 'descending']" sortable>
        <template slot="header" slot-scope="scope">
          <span class="alerts-table-header" @click="toggleClass('zipCode')">
            {{ scope.column.label }}
            <img src="~@/assests/icons/arrow-interactions.svg" alt="Sort Icon" class="margin-left-arrow"
              :class="isRotateClassApply === 'zipCode' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
          </span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import StarRating from 'vue-star-rating'

export default {
  components: {
    StarRating
  },
  data() {
    return {
      isRotateClassApply: '',
      dummyData: [
        {
          id: 1,
          tag: {
            number: '01',
            color: '#89bf40',
            isCart: true
          },
          date: '2024-03-20 09:00 AM',
          name: 'Craig Smith',
          phoneNumber: '54786521234',
          email: 'craig@tag.com',
          zipCode: '54541',
          cursor: 'pointer'
        },
        {
          id: 2,
          tag: {
            number: '02',
            color: '#ff4757',
            isCart: false
          },
          date: '2024-03-20 10:30 AM',
          name: 'John Doe',
          phoneNumber: '5551234567',
          email: 'john@tag.com',
          zipCode: '12345',
          cursor: 'default'
        },
        {
          id: 3,
          tag: {
            number: '03',
            color: '#2ed573',
            isCart: true
          },
          date: '2024-03-20 11:45 AM',
          name: 'Sarah Johnson',
          phoneNumber: '5559876543',
          email: 'sarah@tag.com',
          zipCode: '67890',
          cursor: 'pointer'
        },
        {
          id: 4,
          tag: {
            number: '04',
            color: '#ffa502',
            isCart: false
          },
          date: '2024-03-20 01:15 PM',
          name: 'Mike Wilson',
          phoneNumber: '5552223333',
          email: 'mike@tag.com',
          zipCode: '34567',
          cursor: 'default'
        },
        {
          id: 5,
          tag: {
            number: '05',
            color: '#1e90ff',
            isCart: true
          },
          date: '2024-03-20 02:30 PM',
          name: 'Emily Brown',
          phoneNumber: '5554445555',
          email: 'emily@tag.com',
          zipCode: '89012',
          cursor: 'pointer'
        },
        {
          id: 6,
          tag: {
            number: '06',
            color: '#ff6b81',
            isCart: false
          },
          date: '2024-03-20 03:45 PM',
          name: 'David Lee',
          phoneNumber: '5557778888',
          email: 'david@tag.com',
          zipCode: '45678',
          cursor: 'default'
        }
      ]
    }
  },
  methods: {
    toggleClass(column) {
      this.isRotateClassApply = this.isRotateClassApply === column ? null : column;
    }
  }
}
</script>

<style scoped>
/* Keep only essential styles */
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

.notification-tag-circle {
  background-color: rgb(137, 191, 64);
  color: white;
  width: 23.438px;
  height: 24px;
  display: flex;
  border-radius: 10px;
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
}

.margin-left-arrow {

  transition: transform 0.3s;
}

/* .alerts-table-header {
  position: relative;
  right: 20px;
} */

.main-table-message-flow :deep(.el-table__header-wrapper tr:first-child .alerts-table-header img){
  position: relative;
  right: 20px;
}

.rotate-arrow-ascending {
  transform: rotate(180deg);
}

.rotate-arrow-descending {
  transform: rotate(0deg);
}

.alerts-table-header {
  display: flex;
  align-items: center;
  cursor: pointer;
}


</style>