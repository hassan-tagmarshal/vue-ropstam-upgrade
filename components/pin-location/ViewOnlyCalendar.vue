<template>
    <div>
        <div class="custom-view-only-calendar">
      <div v-for="(month, index) in monthsToDisplay" :key="index" class="month-view">
        <!-- Header showing current month and year -->
        <div class="calendar-header">
          <span>{{ monthNames[month.getMonth()] }}, {{ month.getFullYear() }}</span>
        </div>
  
        <!-- Days of the week -->
        <div class="days-of-week">
          <span v-for="day in daysOfWeek" :key="day">{{ day }}</span>
        </div>
  
        <!-- Dates grid -->
        <div class="dates-grid">
          <div
            v-for="(date, dateIndex) in getCalendarDates(month)"
            :key="dateIndex"
            class="date-cell"
            :class="{
                range: isDateInRange(date),
                'other-month': date.getMonth() !== month.getMonth()
            }"
            :style="getDateStyle(date)"
          >
            {{ date.getDate() }}
          </div>
        </div>
      </div>
    </div>
    </div>
   
  </template>
  
  <script>
  export default {
    props: {
      scheduleDates: {
        type: Array,
        required: true
      }
    },
    data() {
      return {
        daysOfWeek: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        monthNames: [
          'January', 'February', 'March', 'April', 'May', 'June',
          'July', 'August', 'September', 'October', 'November', 'December'
        ],
        monthsToDisplay: [] // List of months to display
      };
    },
    mounted() {
      this.setMonthsToDisplay();
    },
    methods: {
      setMonthsToDisplay() {
        const uniqueMonths = new Set();
        this.scheduleDates.forEach((range) => {
          const startDate = new Date(range.startDate.split('/').reverse().join('-'));
          const endDate = new Date(range.endDate.split('/').reverse().join('-'));
          
          uniqueMonths.add(new Date(startDate.getFullYear(), startDate.getMonth(), 1).toString());
          uniqueMonths.add(new Date(endDate.getFullYear(), endDate.getMonth(), 1).toString());
        });
        // Convert back to Date objects and sort them in chronological order
        this.monthsToDisplay = Array.from(uniqueMonths).map(monthStr => new Date(monthStr)).sort((a, b) => a - b);
      },
      getCalendarDates(month) {
        const dates = [];
        const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
        const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0);
        
        // Get the day of week for the first day (0 = Sunday, 1 = Monday, etc.)
        let startDayOfWeek = firstDay.getDay();
        
        // Convert Sunday (0) to 7 to make Monday = 1, Tuesday = 2, etc.
        if (startDayOfWeek === 0) startDayOfWeek = 7;
        
        // Calculate how many days to go back to get to Monday
        const daysToGoBack = startDayOfWeek - 1;
        
        // Add previous month's trailing days
        for (let i = daysToGoBack; i > 0; i--) {
          const date = new Date(firstDay);
          date.setDate(date.getDate() - i);
          dates.push(date);
        }
        
        // Add current month's days
        for (let day = 1; day <= lastDay.getDate(); day++) {
          dates.push(new Date(month.getFullYear(), month.getMonth(), day));
        }
        
        // Add next month's leading days to complete the grid (if needed)
        const remainingCells = 42 - dates.length; // 6 rows × 7 days = 42 cells
        for (let day = 1; day <= remainingCells && dates.length < 42; day++) {
          dates.push(new Date(month.getFullYear(), month.getMonth() + 1, day));
        }
        
        return dates;
      },
      isDateInRange(date) {
        const normalizedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        return this.scheduleDates.some((range) => {
          const start = new Date(range.startDate.split('/').reverse().join('-'));
          const end = new Date(range.endDate.split('/').reverse().join('-'));
          return normalizedDate >= start && normalizedDate <= end;
        });
      },
      getDateStyle(date) {
        const normalizedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const range = this.scheduleDates.find((range) => {
          const start = new Date(range.startDate.split('/').reverse().join('-'));
          const end = new Date(range.endDate.split('/').reverse().join('-'));
          return normalizedDate >= start && normalizedDate <= end;
        });

        if (range?.color ===  "rgb(255, 255, 255)" || range?.color === "#FFFFFF") {
            return { color: 'black', backgroundColor: range.color };
        } 
  
        return range ? { backgroundColor: range.color } : {};
      },
      listView() {
          this.$emit('listView');
      }
    }
  };
  </script>
  
<style scoped>
.custom-view-only-calendar {
    width: 100%;
    background-color: #222222;
    color: white;
    padding: 20px;
    border-radius: 8px;
    height: 450px;
    overflow: auto;
}

.custom-view-only-calendar-footer {
    background: #4a4a4a;
}

.calendar-header {
    text-align: center;
    margin-bottom: 10px;
    font-size: 16px;
}

.days-of-week {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    margin-bottom: 10px;
}

.dates-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
}

.date-cell {
    text-align: center;
    padding: 10px;
    cursor: pointer;
    border-radius: 50%;
}

.date-cell.range {
    /* border: 2px solid #fff; */
}

.date-cell.other-month {
    color: #777;
    /* background-color: #444; */
}
</style>