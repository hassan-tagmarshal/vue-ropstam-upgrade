<template>
  <!-- Calender  Start -->
  <div class="calender-teetime">
    <VueDatePicker
      v-model="form.date"
      fullscreen-mobile
      allow-overflow="true"
      button-validate="Apply"
      button-cancel="Cancel"
      validate format="dddd, MMMM DD, YYYY"
      class="date-picker-tee"
      @onChange="pickDate()"
      @onOpen="dateHeader()"
    />
  </div>

  <!-- Calender  Ends -->
</template>

<script>
import { reactive } from 'vue'
import { VueDatePicker } from '@mathieustan/vue-datepicker'
import '@mathieustan/vue-datepicker/dist/vue-datepicker.min.css'
export default {
  mounted() {
    this.form.date = this.date
  },
  computed: {
    selectedHole() {
      return this.$store.getters['teetimes/getSelectedHole']
    },
  },
  data() {
    return {
      date: new Date(),
      form: reactive({
        date: '',
      }),
      divCreated: false, // Flag to track whether the div has been created

    }
  },
  components: {
    VueDatePicker,
  },
  methods: {
    dateHeader() {
    // Wait for the element to be available in the DOM
    this.$nextTick(() => {
      if (!this.divCreated) {
        const dateHeader = document.querySelector('.vd-picker');
        const existingDiv = dateHeader.querySelector('.new-div');

        const buttonWrap = dateHeader.querySelector('.vd-picker-header__date');
        const buttonCheck = dateHeader.querySelector('.vd-picker-validate__button-validate');


           // Check if the <div> already exists
      if (!existingDiv) {
        // Step 1: Create a new <div> element
        const newDiv = document.createElement('div');
        newDiv.className = 'header-calender'; // Add a class to the new <div> for future reference
        newDiv.textContent = 'Choose Date:'; // You can set its content if needed

        // Step 2: Insert the <div> as the first child of the parent element (at the top)
        dateHeader.insertBefore(newDiv, dateHeader.firstChild);
      }
        // Check if an image has already been added
        if (!buttonWrap.querySelector('img')) {
          // Step 1: Create a new <img> element
          const newImage = document.createElement('img');
          newImage.src =  require('@/assests/icons/calender-icon.svg'); // Set the image source

          // Step 2: Append the image to the parent element
          buttonWrap.insertBefore(newImage, buttonWrap.firstChild);
        }




        if (!buttonCheck.querySelector('img')) {
          // Step 1: Create a new <img> element
          const newImage = document.createElement('img');
          newImage.src =  require('@/assests/icons/check-calender.svg'); // Set the image source

          // Step 2: Append the image to the parent element
          buttonCheck.insertBefore(newImage, buttonCheck.firstChild);
        }


        // Set the flag to true to prevent creating the image again
        this.divCreated = true;
      }
    });
  },
    async pickDate() {

      const today = new Date()
      const selectedDate = new Date(this.form.date)
      
      today.setHours(0, 0, 0, 0)
      selectedDate.setHours(0, 0, 0, 0)

      this.$store.commit('teetimes/setTeetimeList', [])
      
      this.$store.commit('teetimes/setDatePicked', this.form)
      await this.$store.dispatch('teetimes/getTeetimeSetup', this.form)
      
      if (selectedDate > today) {
        await this.$store.dispatch('teetimes/fetchDefaultTeetimeByDate', this.form)
      } else {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.form)
      }
      
      this.$emit('dateChanged');
    },
  },
}
</script>

<style scoped>
</style>