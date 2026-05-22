import Vue from 'vue'
import VCalendar from 'v-calendar'

// Use v-calendar, v-date-picker & v-popover components globally
Vue.use(VCalendar, {
  // Optional: Set default options if needed
  firstDayOfWeek: 2, // 1 for Sun, 2 for Mon (Adjust this based on your locale)
});