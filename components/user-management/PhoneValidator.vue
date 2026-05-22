<template>
  <div class="phone-validator">
    <el-form-item class="w-100 user-fix">
      <div class="d-flex">
        <vue-country-code
          @onSelect="onSelect"
          :defaultCountry="defaultCountry"
          :disabledFetchingCountry="true"
          :enabledFlags="true"
          :enabledCountryCode="true"
        />
        <el-input
          type="text"
          maxlength="20"
          placeholder="Enter phone number"
          v-model="phoneNumber"
          ref="phone-input"
          class="user-edit-input-number phone-number-input w-100"
          @input="updatePhoneNumber"
          @blur="handleBlur"
          @focus="handleFocus"
          @keyup.enter="updatePhoneNumber"
        />
      </div>
    </el-form-item>
  </div>
</template>

<script>
export default {
  name: "PhoneValidator",
  props: {
    initialPhone: {
      type: String,
      default: "",
    },
  },

  data() {
    return {
      phoneNumber: "",
      editMode: false,
      selectedCountry: null,
      defaultCountry: "",
      initialCountryCode: "",
    };
  },

  watch: {
    initialPhone: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          this.parseInitialPhone(newVal);
        }
      },
      immediate: true,
    },
  },

  mounted() {
    setTimeout(() => {
      this.editMode = true;
    }, 1000);
  },

  async created() {
    await this.getCountryFromIP();
  },

  methods: {
    parseInitialPhone(phone) {
      if (!phone) {
        this.phoneNumber = "";
        return;
      }
      
      if (phone.startsWith("+")) {
        this.phoneNumber = phone;

        const match = phone.match(/^\+(\d{1,4})/);
        if (match) {
          this.initialCountryCode = match[1];
        }
      } else {
        this.phoneNumber = phone;
      }
    },

    async getCountryFromIP() {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        this.defaultCountry = data.country_code || "US";
      } catch (error) {
        console.error("Error getting country from IP:", error);
        this.defaultCountry = "US";
      }
    },

    onSelect(country) {
      if (this.editMode) {
        this.selectedCountry = country;

        let numberWithoutCode = this.phoneNumber;
        if (numberWithoutCode.startsWith("+")) {
          numberWithoutCode = numberWithoutCode.replace(/^\+\d{1,4}/, "");
        }
        this.phoneNumber = `+${country.dialCode}${numberWithoutCode}`;
        this.updatePhoneNumber();
        // Emit focus event to change Edit button to Save
        this.$emit("focus");
      } 
    },

    handleBlur() {
      this.$emit("blur");
    },

    handleFocus() {
      this.$emit("focus");
    },

    updatePhoneNumber() {
      let phoneToEmit = this.phoneNumber;
      
      if (!phoneToEmit.startsWith("+") && this.selectedCountry) {
        phoneToEmit = `+${this.selectedCountry.dialCode}${phoneToEmit}`;
      }
      
      this.$emit("validation-changed", phoneToEmit);
    },
  },
};
</script>

<style scoped>
.phone-validator {
  width: 100%;
}

.w-100 {
  width: 100%;
}

.d-flex {
  display: flex;
  align-items: stretch;
}

.user-fix {
  margin-bottom: 0px !important;
}

/* Styles for the vue-country-code dropdown component */
.phone-validator ::v-deep .vue-country-select .current {
  height: 38px !important;
  background-color: #3f3e3e !important;
}

.phone-validator ::v-deep .vue-country-select .current:focus {
  box-shadow: none !important;
}

.phone-validator ::v-deep .vue-country-select .dropdown:hover {
  background-color: #3f3e3e !important;
}

.phone-validator ::v-deep .vue-country-select .dropdown {
  background-color: #3f3e3e !important;
  border-radius: 4px 0px 0px 4px !important;
}

.phone-validator ::v-deep .vue-country-select {
  height: 38px !important;
  border: none !important;
  background-color: #4a4a4a !important;
  margin-right: 1px !important;
  border-radius: 4px 0px 0px 4px !important;
}

.phone-validator ::v-deep .vue-country-select .dropdown.open {
  background: #3f3e3e !important;
}

.phone-validator ::v-deep .vue-country-select .dropdown-list {
  background-color: #353535 !important;
  width: auto !important;
  border: none !important;
}

.phone-validator ::v-deep .vue-country-select .country-code {
  color: #ffff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  width: max-content;
}

.phone-validator ::v-deep .vue-country-select .dropdown-arrow {
  padding-left: 5px !important;
}

.phone-validator ::v-deep .vue-country-select:focus-within {
  box-shadow: none !important;
}

.phone-validator ::v-deep .vue-country-select .dropdown-item.highlighted {
  background-color: #3f3e3e !important;
}
</style>
