<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <el-container class="menu-settings">
          <el-row :gutter="10" class="interaction-row w-100 pt-4">
            <div class="w-100 setting-header">
              <el-col
                :xs="24"
                :sm="24"
                :md="24"
                :lg="11"
                :xl="15"
                class="padding__none"
              >
                <div class="grid-content bg-purple interaction-heading">
                  <p>Hole Time Template Creation</p>
                </div>
              </el-col>
              <el-col
                :xs="24"
                :sm="24"
                :md="24"
                :lg="14"
                :xl="5"
                class="p-0 w-100"
              >
                <div
                  class="grid-content bg-purple-light usermanagement-breadcrumbs-main"
                >
                  <el-breadcrumb separator-class="el-icon-arrow-right ">
                    <el-breadcrumb-item class="interaction-breadcrumbs"
                    >Management</el-breadcrumb-item
                    >
                    <el-breadcrumb-item
                      class="interaction-breadcrumbs interaction-inner"
                    >
                      <NuxtLink to="/holetimemanagement">
                        <p style="color: #89bf40; cursor: pointer">
                          Hole Time Adjustment
                        </p>
                      </NuxtLink>
                    </el-breadcrumb-item>
                  </el-breadcrumb>
                </div>
              </el-col>
            </div>
          </el-row>
          <div class="adjustment-detail">
            <div style="position: relative">
              <img class="name-icon" src="~@/assests/icons/pen.svg" alt="" />
              <!-- Below commented code is for the input below -->
              <!-- @focus="addGreenBorder('nameInput')"
              :class="{ greenBorder: switchDateInput === 'nameInput' }" -->
              <el-input
                ref="nameInput"
                style="width: 20rem; position: relative"
                class="name-input"
                placeholder="Name"
                v-model="templateName"
                clearable
              ></el-input>
            </div>
            <div
              class="grid-content time-template-dropdown"
              style="
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 15px;
                font-size: small;
              "
            >
              <span class="demonstration" style="color: white"
              >Last 9 start Hole :</span
              >
              <!-- Below commented code is for the input below -->
              <!-- @focus="addGreenBorder('selectInput')"
                :class="{ greenBorder: switchDateInput === 'selectInput' }" -->
              <el-select
                ref="selectInput"
                v-model="selectedSection"
                placeholder="Select"
                @change="updateTriggers"
              >
                <el-option
                  v-for="hole in tableData?.holes"
                  :key="hole.section"
                  :label="`Hole ${hole.name}`"
                  :value="hole.section"
                >
                </el-option>
              </el-select>
            </div>
          </div>
          <!-- <p style="color: white">{{ time }}</p> -->
          <!-- <p style="color: white">{{ this.tableData }}</p> -->

          <!-- ----------------------------- Table ----------------------------- -->
          <el-table
            :data="tableData?.holes"
            style="width: 100%"
            class="pb-4 p-1"
            element-loading-background="rgba(0, 0, 0, 0.8)"
            :sort-orders="['ascending', 'descending']"
            v-loading="loading"
            max-height="1400"
            stripe
          >
            <!-- Hole Number -->
            <el-table-column label="Hole" :min-width="50">
              <template slot="header" slot-scope="scope">
                <span>{{ scope.column.label }} </span>
              </template>
              <template slot-scope="scope">
                <div class="action-container">
                  <span>
                    <p>{{ scope.row.name }}</p>
                  </span>
                </div>
              </template>
            </el-table-column>
            <!--Set Time -->
            <el-table-column label="Time" :min-width="120">
              <template slot="header" slot-scope="scope">
                <span>{{ scope.column.label }} </span>
              </template>
              <template slot-scope="scope">
                <div class="startHole-counters">
                  <!-- Counter 1 -->
                  <div class="action-container count-area">
                    <el-button
                      class="count-btn"
                      @click="decreaseTime1(scope.$index)"
                    >
                      <img src="~@/assests/icons/minusMark.svg" alt="" />
                    </el-button>
                    <span class="percent-box">
                      <p>{{ scope.row.counter1 }}</p>
                      <!-- Display the current counter value -->
                    </span>
                    <el-button
                      class="count-btn"
                      @click="increaseTime1(scope.$index)"
                    >
                      <img src="~@/assests/icons/plusMark.svg" alt="" />
                    </el-button>
                  </div>
                  <!-- Counter 2 -->
                  <div
                    class="action-container count-area"
                    v-if="scope.row.trigger == 'start'"
                  >
                    <el-button
                      class="count-btn"
                      @click="decreaseTime2(scope.$index)"
                    >
                      <img src="~@/assests/icons/minusMark.svg" alt="" />
                    </el-button>
                    <span class="percent-box">
                      <p>{{ scope.row.counter2 }}</p>
                      <!-- Display the current counter value -->
                    </span>
                    <el-button
                      class="count-btn"
                      @click="increaseTime2(scope.$index)"
                    >
                      <img src="~@/assests/icons/plusMark.svg" alt="" />
                    </el-button>
                  </div>
                </div>
              </template>
            </el-table-column>
            <!-- From 1 -->
            <el-table-column label="From 1" :min-width="70">
              <template slot="header" slot-scope="scope">
                <span
                  style="display: flex; justify-content: flex-end; width: 100%"
                >{{ scope.column.label }}
                </span>
              </template>
              <template slot-scope="scope">
                <div
                  style="display: flex; justify-content: flex-end; width: 100%"
                >
                  <span>
                    <p>{{ scope.row.formattedTimes[0] }}</p>
                  </span>
                </div>
              </template>
            </el-table-column>
            <!-- From 1   -->
            <el-table-column label="From 10" :min-width="70">
              <template slot="header" slot-scope="scope">
                <span>{{ scope.column.label }} </span>
              </template>
              <template slot-scope="scope">
                <div class="">
                  <span>
                    <p>{{ scope.row.formattedTimes[1] }}</p>
                  </span>
                </div>
              </template>
            </el-table-column>
            <!-- Addition counter -->
            <el-table-column
              show-overflow-tooltip
              sortable="custom"
              label="Addition"
              :min-width="150"
            >
              <template slot="header" slot-scope="scope">
                <span>{{ scope.column.label }} </span>
              </template>
              <template slot-scope="scope">
                <!-- For Start Addition or for Tigger Start -->
                <div
                  class="action-container count-area"
                  v-if="scope.row.trigger == 'start'"
                >
                  <el-button
                    class="count-btn"
                    @click="decreaseAddition(scope.row)"
                  >
                    <img src="~@/assests/icons/minusMark.svg" alt=""
                    /></el-button>
                  <span class="percent-box">
                    <p>{{ scope.row.startAddition }}</p>
                  </span>
                  <el-button
                    class="count-btn"
                    @click="increaseAddition(scope.row)"
                  >
                    <img src="~@/assests/icons/plusMark.svg" alt=""
                    /></el-button>
                </div>
                <!-- For end Addition or for Tigger stop -->

                <div
                  class="action-container count-area"
                  v-else-if="scope.row.trigger == 'stop'"
                >
                  <el-button
                    class="count-btn"
                    @click="decreaseAddition(scope.row)"
                  >
                    <img src="~@/assests/icons/minusMark.svg" alt=""
                    /></el-button>
                  <span class="percent-box">
                    <p>{{ scope.row.endAddition }}</p>
                  </span>
                  <el-button
                    class="count-btn"
                    @click="increaseAddition(scope.row)"
                  >
                    <img src="~@/assests/icons/plusMark.svg" alt=""
                    /></el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <!-- ----------------------------- Table End----------------------------- -->

          <div class="saason-actions mb-3">
            <span
              class="me-4 pt-1 default-cancel-btn"
              @click="cancelHoleTime = true"
            >Cancel</span
            >
            <el-button class="apply-btn" @click="createTemplate">
              <img
                :src="require('@/assests/icons/save-changes.svg')"
                alt="Save Icon"
                class="save-icon pe-2"
              />
              Save
            </el-button>
          </div>
        </el-container>
      </el-main>
    </el-container>
    <!-- Cancel Dialog -->
    <el-dialog
      class="delete-dialog"
      title="Please Note"
      :visible.sync="cancelHoleTime"
      width="30%"
    >
      <span class="delete-text"
      >Are you sure you want to discard your changes?</span
      >
      <span slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="cancelHoleTime = false">
          <img
            :src="require('@/assests/icons/save-changes.svg')"
            alt="Save Icon"
            class="save-icon"
          />
          Cancel
        </el-button>
        <el-button
          class="user-add-dialogue"
          @click="discardTemplate"
          style="
            background-color: transparent !important;
            border: 1px solid #89bf40 !important;
          "
        >
          Discard
        </el-button>
      </span>
    </el-dialog>
    <!-- Warning Dialog -->
    <el-dialog
      class="delete-dialog"
      title="Please Note"
      :visible.sync="saveHoleTime"
      width="30%"
    >
      <span class="delete-text"
      >Please give your Hole Time Template a name before continuing.</span
      >
      <span slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="saveHoleTime = false">
          <img
            :src="require('@/assests/icons/save-changes.svg')"
            alt="Save Icon"
            class="save-icon"
          />
          Ok
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import HeaderTee from "../../components/header/HeaderTee.vue";
import SideBar from "../../components/main-menu/SideBar.vue";
export default {
  components: {
    HeaderTee,
    SideBar,
  },
  data() {
    return {
      templateName: "",
      isShow: false,
      time: null,
      addition: 0,
      switchDateInput: null,
      cancelHoleTime: false,
      saveHoleTime: false,
      tableData: null,
      selectedSection: null,
      selectedHole: null,
      value: "",
      loading: false,
    };
  },
  methods: {
    //counter
    async fetchCourseHoles() {
      try {
        this.loading = true;
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/holetimes/holes`
        );

        // Step 1: Accumulate raw times first
        let cumulativeTime = 0;
        this.tableData = {
          ...res,
          holes: res.holes.map((hole) => {
            // Accumulate the times
            const rawTime = hole.times[0] || 0;
            cumulativeTime += rawTime;

            return {
              ...hole,
              counter1: rawTime,
              counter2: rawTime,
              rawCumulativeTime: cumulativeTime, // Store the cumulative time before formatting
            };
          }),
        };

        // Step 2: Format the cumulative times after processing
        this.tableData.holes = this.tableData.holes.map((hole) => {
          const formattedTime = this.formatTime(hole.rawCumulativeTime); // Format the cumulative time

          return {
            ...hole,
            times: [
              formattedTime, // Use the formatted cumulative time
              formattedTime, // Duplicate the value at index 1
            ],
            formattedTimes: [
              formattedTime, // Use the formatted cumulative time
              formattedTime, // Duplicate the value at index 1
            ],
          };
        });

        // step 3: Fix last nine times
        const frontNineHoles = this.getFrontNineHoles();
        const backNineHoles = this.getBackNineHoles();
        let rawCumulativeTime = 0;
        backNineHoles.forEach((hole) => {
          const rawTime = hole.counter1 || 0;
          rawCumulativeTime += rawTime;
          hole.times[1] = this.formatTime(rawCumulativeTime);
          hole.formattedTimes[1] = this.formatTime(rawCumulativeTime);
        });
        frontNineHoles.forEach((hole) => {
          const rawTime = hole.counter1 || 0;
          rawCumulativeTime += rawTime;
          hole.times[1] = this.formatTime(rawCumulativeTime);
          hole.formattedTimes[1] = this.formatTime(rawCumulativeTime);
        });
        this.loading = false;
        this.selectedSection = this.tableData.lastNine;
      } catch (e) {
        console.error(e);
      }
    },

    // Counter From 1 (front 9 holes counter)
    increaseTime1(index) {
      const hole = this.tableData.holes[index];
      hole.counter1 += 1; // Increment the counter by 1
      console.log(`Increased counter for Hole ${hole.name}:`, hole.counter);

      // Update the times array and cascade the effect
      this.updateTimes(index, 1); // 1 for increment
    },

    decreaseTime1(index) {
      const hole = this.tableData.holes[index];
      if (hole.counter1 > 0) {
        hole.counter1 -= 1; // Decrement the counter by 1 if greater than 0
        console.log(`Decreased counter for Hole ${hole.name}:`, hole.counter1);

        // Update the times array and cascade the effect
        this.updateTimes(index, -1); // -1 for decrement
      }
    },
    updateTimes(index, increment) {
      // Update the current hole's times
      const hole = this.tableData.holes[index];
      hole.times = hole.times.map((time) => this.adjustTime(time, increment));
      if (hole.trigger === 'start') {
        hole.formattedTimes = hole.formattedTimes.map((time, i) => {
          if (i === 0) {
            return this.adjustTime(time, increment);
          }
          return this.adjustTime(time, 0);
        });

        // Apply cascading effect to subsequent holes
        for (let i = index + 1; i < this.tableData.holes.length; i++) {
          this.tableData.holes[i].times = this.tableData.holes[i].times.map(
            (time) => this.adjustTime(time, increment)
          );
          this.tableData.holes[i].formattedTimes = this.tableData.holes[i].formattedTimes.map(
            (time, j) => {
              if (j === 0) {
                return this.adjustTime(time, increment)
              }
              return this.adjustTime(time, 0)
            }
          );
        }

      } else {
        hole.formattedTimes = hole.formattedTimes.map((time) => this.adjustTime(time, increment));
        if (index < this.tableData.holes.length / 2) {
          // Apply cascading effect to subsequent holes
          for (let i = index + 1; i < this.tableData.holes.length; i++) {
            this.tableData.holes[i].formattedTimes = this.tableData.holes[i].formattedTimes.map(
              (time, j) => {
                if (j === 0) {
                  return this.adjustTime(time, increment)
                } else if (i < this.tableData.holes.length / 2 && j === 1) {
                  return this.adjustTime(time, increment)
                }
                return this.adjustTime(time, 0)
              }
            );
          }
        } else {
          // Apply cascading effect to subsequent holes
          for (let i = index + 1; i < this.tableData.holes.length; i++) {
            this.tableData.holes[i].formattedTimes = this.tableData.holes[i].formattedTimes.map(
              (time) => this.adjustTime(time, increment)
            );
          }

          for (let i = 0; i < this.tableData.holes.length / 2; i++) {
            this.tableData.holes[i].formattedTimes = this.tableData.holes[i].formattedTimes.map(
              (time, j) => {
                if (j === 0) {
                  return this.adjustTime(time, 0)
                }
                return this.adjustTime(time, increment)
              }
            );
          }
        }
      }

      this.time = this.tableData.holes.map((hole) => hole.times);
    },

    formatTime(minutes) {
      const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
      const mins = String(minutes % 60).padStart(2, "0");
      return `${hours}:${mins}`;
    },
    // Counter From 10
    increaseTime2(index) {
      const hole = this.tableData.holes[index];
      hole.counter2 += 1; // Increment the counter by 1
      //console.log(`Increased counter for Hole ${hole.name}:`, hole.counter2);

      // Update only the 2nd time in the array and cascade the effect
      this.updateTimes2(index, 1); // 1 for increment
    },

    // Decrement the 2nd time in the array for a specific hole
    decreaseTime2(index) {
      const hole = this.tableData.holes[index];
      if (hole.counter2 > 0) {
        hole.counter2 -= 1; // Decrement the counter by 1 if greater than 0
        //console.log(`Decreased counter for Hole ${hole.name}:`, hole.counter2);

        // Update only the 2nd time in the array and cascade the effect
        this.updateTimes2(index, -1); // -1 for decrement
      }
    },

    // Update the times array with cascading effect
    updateTimes2(index, increment) {
      if (index === 0) {
        // increments hole 1 - 9 (front 9)
        for (let i = 0; i < this.tableData.holes.length / 2; i++) {
          this.tableData.holes[i].formattedTimes = this.tableData.holes[i].formattedTimes.map(
            (time, j) => {
              if (j === 0) {
                return this.adjustTime(time, 0)
              }
              return this.adjustTime(time, increment)
            }
          );
        }
      } else {
        // increments hole 10 - 18 (back 9), 1 - 9 (front 9)
        for (let i = 0; i < this.tableData.holes.length; i++) {
          this.tableData.holes[i].formattedTimes = this.tableData.holes[i].formattedTimes.map(
            (time, j) => {
              if (j === 0) {
                return this.adjustTime(time, 0)
              }
              return this.adjustTime(time, increment)
            }
          );
        }
      }
      // Update the time property with the new times
      this.time = this.tableData.holes.map((hole) => hole.times);
    },

    adjustTime(timeStr, increment) {
      const [hours, minutes] = timeStr.split(":").map(Number);
      let totalMinutes = hours * 60 + minutes + increment;

      // Ensure that time does not go below 00:00
      totalMinutes = Math.max(0, totalMinutes);

      return this.formatTime(totalMinutes);
    },
    updateTriggers() {
      const selectedHoleIndex = this.tableData.holes.findIndex(
        (hole) => hole.section === this.selectedSection
      );

      if (selectedHoleIndex === -1) return;

      // console.log("selected Index :", selectedHoleIndex);
      // Adjust index if it's between 0-9
      const adjustedSelectedHoleIndex =
        selectedHoleIndex >= 0 && selectedHoleIndex <= 3
          ? selectedHoleIndex + 1
          : selectedHoleIndex;

      // console.log("Updated Index :", adjustedSelectedHoleIndex);
      // console.log("------------------------------------------------");
      // Find all indices of holes with the "start" trigger, ignoring the first one
      const startTriggerIndices = this.tableData.holes
        .map((hole, index) => (hole.trigger === "start" ? index : -1))
        .filter((index) => index > 0);

      const currentStartIndex =
        startTriggerIndices.length > 0 ? startTriggerIndices[0] : -1;

      // Set the old start trigger to "null", but only if it's not the first one
      if (currentStartIndex !== -1) {
        this.tableData.holes[currentStartIndex].trigger = "null";
      }

      // Find the index of the "HH" row
      const hhIndex = this.tableData.holes.findIndex(
        (hole) => hole.name === "HH"
      );

      if (hhIndex !== -1) {
        const [hhRow] = this.tableData.holes.splice(hhIndex, 1);
        const newIndex =
          adjustedSelectedHoleIndex > 0 ? adjustedSelectedHoleIndex - 1 : 0;
        // console.log("HH New Index", newIndex);
        this.tableData.holes.splice(newIndex, 0, hhRow);
      }

      // Find the index of the "trigger stop" row
      const tsIndex = this.tableData.holes.findIndex(
        (hole) => hole.trigger === "stop"
      );
      // console.log("Stop Trigger Index", tsIndex);

      if (tsIndex !== -1) {
        // Reset the "Stop trigger" row
        this.tableData.holes[tsIndex].trigger = "null";
        this.tableData.holes[tsIndex].endAddition = 0;

        const newIndex =
          adjustedSelectedHoleIndex > 0 ? adjustedSelectedHoleIndex - (hhIndex !== -1 ? 2 : 1) : 0;
        this.tableData.holes[newIndex].trigger = "stop";
        this.tableData.holes[newIndex].endAddition = 0;
      }

      // Set the new start trigger for the selected row
      if (adjustedSelectedHoleIndex > 0) {
        this.tableData.holes[adjustedSelectedHoleIndex].trigger = "start";
        this.tableData.holes[adjustedSelectedHoleIndex].endAddition = 0;
      }

      // console.log("Updated triggers:", this.tableData.holes);
      this.tableData.lastNine = this.selectedSection;

      // step 3: Fix last nine times
      const frontNineHoles = this.getFrontNineHoles();
      const backNineHoles = this.getBackNineHoles();
      let rawCumulativeTime = 0;

      this.tableData.holes = this.tableData.holes.map((hole) => {
        const index = backNineHoles.findIndex(h => h.sectionNumber === hole.sectionNumber);
        if (index >= 0) {
          const rawTime = hole.counter1 || 0;
          rawCumulativeTime += rawTime;

          return {
            ...hole,
            counter1: backNineHoles[index].counter1,
            counter2: rawTime,
            endAddition: backNineHoles[index].endAddition,
            hole: backNineHoles[index].hole,
            rawCumulativeTime: rawCumulativeTime,
            rawTimeBack: backNineHoles[index].rawTimeBack,
            rawTimeFront: backNineHoles[index].rawTimeFront,
            sectionNumber: backNineHoles[index].sectionNumber,
            startAddition: backNineHoles[index].startAddition,
            times: [backNineHoles[index].times[0], this.formatTime(rawCumulativeTime)],
            formattedTimes: [backNineHoles[index].formattedTimes[0], this.formatTime(rawCumulativeTime)],
          };
        }

        return {
          ...hole,
        };
      });

      this.tableData.holes = this.tableData.holes.map((hole) => {
        const index = frontNineHoles.findIndex(h => h.sectionNumber === hole.sectionNumber);
        if (index >= 0) {
          const rawTime = hole.trigger === 'start' ? (hole.counter2 || 0) : (hole.counter1 || 0);
          rawCumulativeTime += rawTime;

          return {
            ...hole,
            counter1: frontNineHoles[index].counter1,
            counter2: frontNineHoles[index].trigger === 'start' ? frontNineHoles[index].counter2 : rawTime,
            endAddition: frontNineHoles[index].endAddition,
            hole: frontNineHoles[index].hole,
            rawCumulativeTime: rawCumulativeTime,
            rawTimeBack: frontNineHoles[index].rawTimeBack,
            rawTimeFront: frontNineHoles[index].rawTimeFront,
            sectionNumber: frontNineHoles[index].sectionNumber,
            startAddition: frontNineHoles[index].startAddition,
            times: [frontNineHoles[index].times[0], this.formatTime(rawCumulativeTime)],
            formattedTimes: [frontNineHoles[index].formattedTimes[0], this.formatTime(rawCumulativeTime)],
          };
        }

        return {
          ...hole,
        };
      });
    },

    increaseAddition(row) {
      if (row.trigger === "start") {
        if (row.startAddition !== null) {
          row.startAddition++;
        } else {
          row.startAddition = 1; // Initialize if it's null
        }
        console.log("Trigger start, updated startAddition:", row.startAddition);
      } else if (row.trigger === "stop") {
        if (row.endAddition !== null) {
          row.endAddition++;
        } else {
          row.endAddition = 1; // Initialize if it's null
        }
        console.log("Trigger stop, updated endAddition:", row.endAddition);
      }
    },

    decreaseAddition(row) {
      if (row.trigger === "start") {
        if (row.startAddition !== null && row.startAddition > 0) {
          row.startAddition--;
        } else {
          row.startAddition = 0; // Prevent negative values
        }
        console.log("Trigger start, updated startAddition:", row.startAddition);
      } else if (row.trigger === "stop") {
        if (row.endAddition !== null && row.endAddition > 0) {
          row.endAddition--;
        } else {
          row.endAddition = 0; // Prevent negative values
        }
        console.log("Trigger stop, updated endAddition:", row.endAddition);
      }
    },
    async createTemplate() {
      if (!this.templateName) {
        this.saveHoleTime = true;
        return;
      }
      try {
        // Convert time strings to minutes
        const convertTimeToMinutes = (timeString) => {
          const [hours, minutes] = timeString.split(":").map(Number);
          return hours * 60 + minutes;
        };

        // Construct the request payload
        const payload = {
          name: this.templateName,
          lastNineStart: this.selectedSection || this.tableData.lastNine,

          // Assuming this exists in tableData
          holes: this.tableData.holes.map((hole) => ({
            name: hole.name,
            section: hole.section,
            trigger: hole.trigger,
            times: hole.formattedTimes.map((time) => convertTimeToMinutes(time)), // Convert each time to minutes
            startAddition: hole.startAddition,
            endAddition: hole.endAddition,
            rawTimeFront: hole.counter1,
            rawTimeBack: hole.trigger ? hole.counter2 : hole.counter1,
          })),
        };

        // Make the POST request with the constructed payload
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/holetimes/templates`,
          payload
        );
        this.$router.push("/holetimemanagement");
      } catch (e) {
        console.error(e);
      }
    },
    discardTemplate() {
      this.cancelHoleTime = false;
      this.$router.push("/holetimemanagement");
    },

    getFrontNineHoles() {
      if (this.tableData && this.tableData.lastNine) {
        return this.tableData.holes.filter(
          (hole) => hole.section < this.tableData.lastNine - 1 // -1 will include tee
        );
      }
      return [];
    },

    getBackNineHoles() {
      if (this.tableData && this.tableData.lastNine) {
        return this.tableData.holes.filter(
          (hole) => hole.section >= this.tableData.lastNine - 1 // -1 will include tee
        );
      }
      return [];
    },
  },
  mounted() {
    // document.addEventListener("click", this.handleClickOutside);
    this.fetchCourseHoles();
  },
};
</script>

<style scoped>
.menu-settings {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.setting-header {
  display: flex;
  justify-content: center;
  align-items: center;
}

.active-table-profile {
  font-weight: 600 !important;
  background: #6d6d6d;
}

.menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.menu-add {
  width: 26% !important;
}

@media (max-width: 570px) {
  .menu-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .setting-header {
    flex-direction: column;
    gap: 20px;
  }

  .el-button {
    width: 150px !important;
  }
}

.profile-tab {
  display: flex;
  width: 310px;
  padding: 5px;
  background: hsl(0, 0%, 13%);
  border-radius: 4px;
}

.active-table-profile[data-v-d7fbc958] {
  font-weight: 600 !important;
  background: #6d6d6d;
}

.profile-tab-btn {
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  width: 100%;
  font-style: normal;
  font-size: 14px;
  font-weight: 400 !important;
  border: none;
  line-height: 14px !important;
  padding: 5px !important;
  color: #fff;
  text-align: center;
}

.goal-module-add {
  color: white !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 30px;
  width: 100%;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  padding: 4px 18px !important;
  transition: none !important;
  outline: none;
}

::v-deep .el-input {
  top: 0px !important;
}
::v-deep .usermanagement-breadcrumbs-main {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 13px !important;
}

::v-deep .user-add {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 34px !important;
  width: 100% !important;
  min-width: 100px !important;
  font-weight: 400 !important;
  margin-bottom: 5px !important;
  padding: 9px 12px !important;
}

/* New */

p {
  margin: 0 !important;
}
::v-deep .el-input__inner {
  height: 36px;
  width: 100%;
  border-radius: 5px;
  border-style: hidden;
  background-color: #515151 !important;
  color: white;
}
::v-deep .action-container,
::v-deep .count-area {
  display: flex;
  justify-content: space-around;
}
::v-deep .count-area {
  justify-content: center !important;
  gap: 20px;
  align-items: center;
}
::v-deep .count-btn {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: transparent;
  border: transparent;
}
::v-deep .percent-box {
  max-width: 85px;
  min-width: 80px;
  width: 100%;
  height: 34px;
  border-radius: 4px;
  background: #494949;
  display: flex;
  justify-content: center;
  align-items: center;
}
::v-deep .percent-box p {
  color: #fff;
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  margin: 0px;
}
::v-deep td.el-table__cell .col {
  position: relative;
}
::v-deep td.el-table__cell .col::after {
  content: "";
  position: absolute;
  top: 15px;
  right: 0;
  bottom: 0;
  width: 1px;
  height: 25px;
  background-color: #494949;
}

/* ::v-deep td.el-table_3_column_10.el-table__cell,
::v-deep td.el-table_3_column_11.el-table__cell,
::v-deep td.el-table_3_column_12.el-table__cell,
::v-deep td.el-table_3_column_13.el-table__cell,
::v-deep td.el-table_3_column_14.el-table__cell,
::v-deep td.el-table_3_column_14.el-table__cell {
  position: relative;
}
::v-deep td.el-table_3_column_10.el-table__cell::after,
::v-deep td.el-table_3_column_11.el-table__cell::after,
::v-deep td.el-table_3_column_12.el-table__cell::after,
::v-deep td.el-table_3_column_13.el-table__cell::after,
::v-deep td.el-table_3_column_14.el-table__cell::after,
::v-deep td.el-table_3_column_14.el-table__cell::after {
  content: "";
  position: absolute;
  top: 15px;
  right: 0;
  bottom: 0;
  width: 1px;
  height: 25px;
  background-color: #494949;
} */
::v-deep .saason-actions {
  display: flex;
  justify-content: end;
  margin-top: 1rem;
  width: 100%;
}
::v-deep .apply-btn {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 32px;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  padding: 4px 18px !important;
  transition: none !important;
  outline: none;
}

::v-deep .default-cancel-btn {
  color: #adadad;
  cursor: pointer;
}
::v-deep .adjustment-detail {
  display: flex;
  justify-content: flex-start;
  gap: 4rem;
  width: 100%;
}

::v-deep .name-input .el-input__inner {
  padding-left: 2.5rem;
}
::v-deep .greenBorder {
  border: 1px solid #89bf40;
  border-radius: 5px;
}
::v-deep .name-icon {
  position: absolute;
  z-index: 99;
  top: 10px;
  left: 1rem;
}

::v-deep .el-dialog__body {
  padding: 30px 20px;
  color: #606266;
  font-size: 14px;
  word-break: break-all;
}

::v-deep .delete-dialog .el-dialog {
  height: auto;
  width: 500px;
  background-color: #222222;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  border-radius: 8px !important;
}

::v-deep .user-add-dialogue {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 37px !important;
  font-weight: 400 !important;
  /* width: 100%; */
  margin-bottom: 5px !important;
  padding: 0px 15px !important;
}

::v-deep .delete-dialog .el-dialog .el-dialog__header .el-dialog__title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}
::v-deep .delete-dialog .delete-text {
  color: #fff;
}
@media (min-width: 320px) and (max-width: 780px) {
  ::v-deep .adjustment-detail {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  ::v-deep .name-input {
    width: 17.8rem !important;
  }
  ::v-deep .count-area {
    gap: 0px;
  }
}
::v-deep .startHole-counters {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
</style>
