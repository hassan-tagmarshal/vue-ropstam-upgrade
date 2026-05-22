<template>
  <div>

    <div class="save-option-directory">
      <p class="m-0 edit-directory-option px-3 py-2">Edit</p>
      <div class="px-3 py-2 d-flex justify-content-between">
        <div>
          <p class="m-0 text-cell-option d-flex">1.&nbsp; &nbsp; <span> To begin, click <b>Edit</b></span> </p>
          <p class="m-0 text-cell-option d-flex">2.&nbsp; &nbsp;<span>Add your <b>Field Name</b> and <br> Add your
              <b>Option Names</b> </span> </p>
          <p class="m-0 text-cell-option d-flex">3.&nbsp; &nbsp; <span>Click <b>Save</b></span> </p>
        </div>
        <div class="select-option-directory">
          <span v-show="!isEditing" @click="cancelChanges">Cancel</span>
          <!-- <button @click="toggleEdit"> -->
          <button @click="handleButtonClick">
            <img :src="buttonIcon" alt="Edit Icon" class="edit-icon p-0" />
            {{ buttonText }}
          </button>
        </div>
      </div>
    </div>

    <div class="data-directory-main overflow-auto" :class="{ 'disabled': isEditing }">
      <div class="data-directory-scroll">
        <el-row>
          <el-col :span="6" v-for="field in fields" :key="field._id" class="bg-directory-column">
            <div class="grid-content bg-purple bg-left-data-directory">
              <!-- Header Columns Loop -->
              <div class="edit-option-wrap">
                <p v-if="!field.showInput" class="text-white w-100 m-0 d-flex justify-content-between"
                  @click="startEditing(field, $event)" :class="fieldClasses(field.name || 'Option Name')">
                  {{ field.name || 'Field Name' }}
                  <img :src="require('../../assests/icons/delete-changes.svg')" alt="Delete Icon" class="delete-icon p-0"
                    @click="deleteField(field, index)" />
                </p>
                <div v-if="field.showInput" class="text-white w-100 m-0 d-flex justify-content-between">
                  <input ref="inputField" type="text" class="w-100 input-option-wrap me-2"
                    @keyup.enter="updateField(field)" id="fieldInput" v-model="field.name"
                    placeholder="Enter Your Field Name" @blur="stopEditing(field)" />
                </div>
              </div>

              <!-- Body Columns Loop -->
              <div v-for="(option, index) in field.options" :key="index" class="edit-option-wrap">
                <div class="text-white w-100 m-0 d-flex justify-content-between">
                  <p v-if="!field.showInputOption[index]" class="editable-option m-0 w-100 d-flex justify-content-between"
                    @click="startEditingOption(field, index)"
                    :class="optionClasses(renderOption(option) || 'Option Name')">
                    {{ renderOption(option) || 'Option Name' }}
                  </p>
                  <input v-show="field.showInputOption[index]" type="text" class="w-100 input-option-wrap me-2"
                    v-model="field.options[index]" @keyup.enter="updateOption(field, index)"
                    placeholder="Enter Your Option Name" @blur="stopEditingOption(field, index)"
                    :ref="`inputRef_${field._id}_${index}`" />
                  <img :src="require('../../assests/icons/delete-changes.svg')" alt="Delete Icon" class="delete-icon p-0"
                    @click="deleteOption(field, index)" />
                </div>
              </div>

              <div class="text-center">
                <img :src="require('../../assests/icons/add-data-direcotry.svg')" alt="Add Icon" class="add-icon p-0"
                  @click="addNewOption(field)" />
              </div>
            </div>
          </el-col>


        </el-row>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      showInputOption: [],
      editingOptionIndex: -1,
      editingField: null,
      isEditing: false,
      updatedValue: "",

      fields: [
        {
          name: "",
          options: [''],
          _id: "65794154dd7f379eec10f6ca",
          showInput: false,
          showInputOption: [],
        },
        {
          name: "",
          options: [''],
          _id: "65794154dd7f379eec10f6c7",
          showInput: false,
          showInputOption: [],
        },


        {
          name: "",
          options: [''],
          _id: "65794154dd7f379eec10f6c8",
          showInput: false,
          showInputOption: [],
        },

        {
          name: "",
          options: [''],
          _id: "65794154dd7f379eec10f6c9",
          showInput: false,
          showInputOption: [],
        },


      ],
    };

  },

  watch: {
    'field.showInput'(newValue, oldValue) {
      if (!newValue && oldValue) {
        // If showInput is false (closed) and was true (was open),
        // it means the input field was closed
        this.stopEditing(this.field);
      }
    },
    'field.showInputOption': {
      handler(newValue, oldValue) {

        // Check if showInputOption has changed to true
        if (newValue.some((value) => value === true)) {
          this.$nextTick(() => {
            const inputElement = this.$refs[`inputRef_${field._id}_${index}`];
            console.log(inputElement, "sasa")
            if (inputElement && inputElement.focus) {
              inputElement.focus();
            }

          });
        }
      },
      deep: true,
    },
  },
  mounted() {
    this.isEditing = true;
    this.fetchData()
    document.addEventListener('click', this.handleDocumentClick);

  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleDocumentClick);
  },
  computed: {
    optionClasses() {
      return (option) => {
        return {
          'option-class': option === 'Option Name',
          'wrap-option-color': option !== 'Option Name',
          'option-name': option === 'Option Name',
        };
      };
    },
    fieldClasses() {
      return (fieldName) => {
        return {
          'option-class': fieldName === 'Field Name',
          'wrap-option-color': fieldName !== 'Field Name',
          'field-class': fieldName === 'Field Name',
        };
      };
    },

    buttonText() {
      return this.isEditing ? 'Edit' : 'Save';
    },
    buttonIcon() {
      return this.isEditing
        ? require('../../assests/icons/edit-changes.svg')
        : require('../../assests/icons/save-changes.svg')
    },
    // ---------Convert the option value to a string--------
    renderOption() {
      return (option) => {
        return option !== null && option !== undefined ? String(option) : 'Option Name';
      };
    },
  },
  created() {

  },
  methods: {

    handleDocumentClick(event) {
      // Check if the clicked element is outside the input field
      const isClickedInsideInput = this.$refs.inputField && this.$refs.inputField.contains(event.target);

      // If clicked outside the input field, stop editing
      if (!isClickedInsideInput) {
        this.stopEditing(this.field);
      }
    },
    //----------------GET DATA-DIRECTORY DATA-----------
    async fetchData() {
      try {
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/datadirectory/getActiveDataDirectory/`)
        // Initialize an array with four default field objects
        const defaultFields = [
          { name: '', options: [], _id: '1', showInput: false, showInputOption: [] },
          { name: '', options: [], _id: '2', showInput: false, showInputOption: [] },
          { name: '', options: [], _id: '3', showInput: false, showInputOption: [] },
          { name: '', options: [], _id: '4', showInput: false, showInputOption: [] },
        ];
        this.fields = defaultFields.map((defaultField, index) => {
          // If the API response has a corresponding field, update with the API data
          const apiField = response.fields[index]
          return {
            name: apiField ? apiField.name : defaultField.name,
            options: apiField ? apiField.options : defaultField.options,
            _id: apiField ? apiField._id : defaultField._id,
            showInput: false,
            showInputOption: new Array(apiField ? apiField.options.length : defaultField.options.length).fill(false),
          }
        })
      } catch (error) {
        console.error('Error fetching data:', error.message)
      }
    },
    cancelChanges() {
      this.fetchData()
      this.isEditing = !this.isEditing;
    },
    //----------------POST DATA-DIRECTORY DATA-------------
    async saveData() {
      const nonEmptyFields = this.fields.filter((field) => field.name.trim() !== '' && field.options.length > 0)
      // const emptyOptionsFields = this.fields.filter((field) => field.options.length === 0)
      // if (emptyOptionsFields.length > 0) {
      //   this.$vToastify.error('Options for a fields cannot be empty.')
      //   return
      // }
      const payload = {
        fields: nonEmptyFields.map((field) => ({
          name: field.name,
          options: field.options
            .filter(option => option.trim() !== '') // Filter out empty strings
            .map((option) => (option !== null && option !== undefined ? option : 'Option Name')),
        })),
      };

      this.$vToastify.removeToast()
      console.log('payload', payload)

      try {
        const response = await this.$axios.post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/datadirectory/saveDataDirectoryTemplate`, payload)
        console.log('POST request successful:', response)

        // Close all input fields after saving
        this.fields.forEach((field) => {
          field.showInput = false
          field.showInputOption = field.options.map(() => false)
        })

        this.isEditing = !this.isEditing
        this.$vToastify.success('New Data Directory Template created successfully.')
      } catch (error) {
        console.error('POST request failed:', error)
      }
    },
    handleButtonClick() {
      if (this.buttonText === 'Save') {
        this.saveData()
      } else {
        this.toggleEdit()
      }
    },
    handleCancelButton() {
      // Reset all fields to their initial empty state
      this.fields.forEach((field) => {
        field.name = "";
        field.options = [''];
        field.showInput = false;
        field.showInputOption = new Array(field.options.length).fill(false);
      });

      // Toggle the editing state if needed
      this.toggleEdit();
    },

    addNewOption(field) {
      field.options.push('');
      const newIndex = field.options.length - 1;
      this.$set(field.showInputOption, newIndex, true);

      // Use $nextTick to ensure DOM update before focusing on the input field
      this.$nextTick(() => {
        const inputRef = `inputRef_${field._id}_${newIndex}`;
        const inputElement = this.$refs[inputRef];
        if (inputElement && inputElement[0] && inputElement[0].focus) {
          inputElement[0].focus();
        }
      });
    },

    toggleEdit() {
      this.isEditing = !this.isEditing;

      if (!this.isEditing) {
        this.fields.forEach((field) => {
          field.showInput = false;
          field.showInputOption = field.options.map(() => false);
        });
      }
    },

    toggleInput(field) {
      field.showInput = !field.showInput;
    },

    startEditing(field, event) {
      this.fields.forEach((f) => {
        if (f) {
          f.showInput = false;
        }
      });

      if (field) {
        field.showInput = true;
        this.$nextTick(() => {
          const inputElement = document.querySelector("#fieldInput")
          console.log('inputElement:', inputElement);
          if (inputElement && inputElement.focus) {
            console.log('Focusing on the input element.');
            inputElement.focus();
          } else {
            console.log('Unable to focus on the input element.');
          }
        });
      } else {
        console.log('Field is undefined or null.');
      }
    },
    stopEditing(field) {
      field.showInput = false;
    },

    stopEditingOption(field, index) {
      this.$set(field.showInputOption, index, false);
    },

    updateField(field) {
      this.stopEditing(field);
      console.log('update', field)
    },
    deleteField(field, index) {
      if (field.showInputOption[index]) {
        this.stopEditingOption(field, index);
      }
      field.name = "";

      // field.options.splice(index, 1);
    },
    deleteOption(field, index) {
      if (field.showInputOption[index]) {
        this.stopEditingOption(field, index);
      }

      field.options.splice(index, 1);
    },


    startEditingOption(field, index) {
      console.log('startEditingOption called');

      this.fields.forEach((f) => {
        this.$set(f.showInputOption, index, false);
      });

      this.$set(field.showInputOption, index, true);

      this.$nextTick(() => {
        const inputElement = this.$refs[`inputRef_${field._id}_${index}`][0];

        if (inputElement && inputElement.focus) {
          inputElement.focus();
        }
      });
    },



    updateOption(field, index) {
      this.stopEditingOption(field, index);
      console.log('updateOption', field, index)
    },

  }
}
</script>

<style scoped>
.bg-left-data-directory {
  border-right: 1px solid #4A4A4A;
}

.bg-directory-column:last-child .bg-left-data-directory {
  border-right: none;
}

.option-name-class,
.field-class {
  color: rgba(255, 255, 255, 0.25) !important;
  font-family: Roboto !important;
  font-size: 14px !important;
  font-style: normal !important;
  font-weight: 400 !important;
}

.save-option-directory {
  border-radius: 10px;
  background: #222;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.15);
  width: 500px !important;
  margin-bottom: 15px !important;
}

.data-directory-main {
  border-radius: 10px;
  background: #222;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.25);
  padding: 10px;
  height: auto;
  border: 1px solid var(--Tag-Green, #89BF40);
  display: flex;
  margin-bottom: 20px;
  flex-direction: column;
}

.disabled {
  pointer-events: none;
  opacity: 0.6;
  /* You can adjust the opacity to visually indicate that it's disabled */
  border: 0px solid var(--Tag-Green, #89BF40) !important;

}

.data-directory-scroll {
  overflow: auto;
}

.input-option-wrap,
.input-option-wrap:focus-visible {
  border-radius: 4px !important;
  border: 1px solid #88BE40 !important;
  background: #484848 !important;
  color: #ffff !important;
  padding: 5px !important;
  outline: -webkit-focus-ring-color auto 0px;
}


.data-directory-scroll::-webkit-scrollbar {
  width: 4px;
  margin: 10px !important;
}

.option-class {
  color: rgba(255, 255, 255, 0.25);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.wrap-option-color {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.edit-directory-option {
  color: #FFF;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
}

.text-cell-option {
  color: #FFF;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 300;
}

.text-cell-option b {
  color: #FFF;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 700;
}

.select-option-directory {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 170px;
}

.select-option-directory span {
  color: var(--Tag-Green, #89BF40);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  margin-right: 30px;
}

.edit-option-wrap {
  margin: 10px 5px;
  padding: 10px;
  border-radius: 4px;

}

.edit-option-wrap:nth-child(even) {
  background: #353535;
}

.select-option-directory button {
  border-radius: 4px;
  background: var(--Tag-Green, #89BF40);
  border: none !important;
  display: inline-flex;
  padding: 4px 12px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: var(--White, #FFF);
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.add-icon {
  cursor: pointer;
}

@media screen and (max-width: 765px) and (min-width: 350px) {
  .data-directory-scroll {
    width: 700px !important;
  }


}

@media screen and (max-width: 991px) and (min-width: 766px) {}
</style>