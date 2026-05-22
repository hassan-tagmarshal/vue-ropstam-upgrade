<template>
  <div class="gap-cards" :class="[toggleClasses.tagSideBar ? gap - cards : '', gap - cards]">
    <div class="w-mapdashboard"> </div>
    <template v-for="item in gapMonitor">
      <div v-if="item.hole !== 0" class="hole1 hole">
        <hr :style="{
          border: `2px solid ${item.color}`, 
          margin: '3px 5px 0 5px', 
          backgroundColor: item.color, 
          borderRadius: '5px',
          height: '1px', 
          opacity: '1 !important'
        }"/>
        <p >{{ item.displayHole ? '' : item.hole ? 'hole' : 'Halfway' }}
          <span :style="{paddingTop: item.displayHole ? '10px' : ''}"> 
            {{ item.displayHole ? item.displayHole :  item.hole ? item.hole : ''  }}
          </span>
        </p>
        <div v-if="item.hole != null" class="gap-hole-cards">
          <!-- Section 1 For Each Card -->
          <div class="gap-cards-inner">
            <template v-if="checkSectionNumber(item, 1)">
              <div v-for="(tag, index) in filterTagsList(item, 1)" @click="handleSideBar(tag)"
                @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)"
                :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                {{ tag.tag }}
                <!-- </btn> -->
              </div>
            </template>
          </div>
          <!-- Section 2 For Each Card -->
          <template v-if="item.data.length < 4 && item.data.length > 1">
            <div class="gap-cards-inner">
              <template v-if="checkSectionNumber(item, 2)">
                <div v-for="(tag, index) in filterTagsList(item, 2)"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </template>
            </div>
          </template>
          <!-- Big Block -->
          <template v-if="item.data.length == 4">
            <template v-if="checkSectionNumber(item, 2)">
              <div class="gap-cards-block">
                <!-------------- Card 2 Inside Block ----------->
                <div class="gap-cards-inner">
                  <template v-if="checkSectionNumber(item, 2)">
                    <div v-for="(tag, index) in filterTagsList(item, 2)"
                      @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                      :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index"
                      v-show="index < 4" :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }"
                      class="gap-card-number-green" :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                      <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                      {{ tag.tag }}
                      <!-- </btn> -->
                    </div>
                  </template>
                </div>
                <!-----------------End Card 2 Inside Block ---------->
                <!---------------- Card 3 Inside Block -------------->
                <div class="gap-cards-inner">
                  <template v-if="checkSectionNumber(item, 3)">
                    <div v-for="(tag, index) in filterTagsList(item, 3)"
                      @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                      :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index"
                      v-show="index < 4" :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }"
                      class="gap-card-number-green" :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                      <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                      {{ tag.tag }}
                      <!-- </btn> -->
                    </div>
                  </template>
                </div>
                <!-----------------End Card 3 Inside Block ----------->
              </div>
            </template>
          </template>
          <!-- End Big Block -->
          <!-- Section 3 For Each Card -->
          <template v-if="item.data.length < 4 && item.data.length > 2">
            <div class="gap-cards-inner">
              <template v-if="checkSectionNumber(item, 3)">
                <div v-for="(tag, index) in filterTagsList(item, 3)"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </template>
            </div>
          </template>
          <!-- Section 4 For Each Card -->
          <div v-if="item.data.length == 4" class="gap-cards-inner">
            <template v-if="checkSectionNumber(item, 4)">
              <div v-for="(tag, index) in filterTagsList(item, 4)"
                @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                {{ tag.tag }}
                <!-- </btn> -->
              </div>
            </template>
          </div>
        </div>

        <!-- Halfway Block -->
        <div v-if="checkHalfway(item)" class="halfway">
          <!-- <p>Halfway</p> -->
          <div class="gap-hole-cards">
            <div class="gap-cards-inner-hole-half">
              <div class="gap-card-hole-two halfway-tags">
                <div v-for="(tag, index) in filterHalfwayTags()"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- End Halfway Block -->
      </div>
    </template>

    <template v-for="item in gapMonitor_second">
      <div v-if="item.hole !== 0" class="hole1 hole">
        <hr :style="{
          border: `2px solid ${item.color}`, 
          margin: '3px 5px 0 5px', 
          backgroundColor: item.color, 
          borderRadius: '5px',
          height: '1px', 
          opacity: '1 !important'
        }"/>
        <p >{{ item.displayHole ? '' : item.hole ? 'hole' : 'Halfway' }}
          <span :style="{paddingTop: item.displayHole ? '10px' : ''}"> 
            {{ item.displayHole ? item.displayHole :  item.hole ? item.hole : ''  }}
          </span>
        </p>
        <div v-if="item.hole != null" class="gap-hole-cards">
          <!-- Section 1 For Each Card -->
          <div class="gap-cards-inner">
            <template v-if="checkSectionNumber(item, 1)">
              <div v-for="(tag, index) in filterTagsList(item, 1)"
                @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                {{ tag.tag }}
                <!-- </btn> -->
              </div>
            </template>
          </div>
          <!-- Section 2 For Each Card -->
          <template v-if="item.data.length < 4 && item.data.length > 1">
            <div class="gap-cards-inner">
              <template v-if="checkSectionNumber(item, 2)">
                <div v-for="(tag, index) in filterTagsList(item, 2)"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </template>
            </div>
          </template>
          <!-- Big Block -->
          <template v-if="item.data.length == 4">
            <template v-if="checkSectionNumber(item, 2)">
              <div class="gap-cards-block">
                <!-------------- Card 2 Inside Block ----------->
                <div class="gap-cards-inner">
                  <template v-if="checkSectionNumber(item, 2)">
                    <div v-for="(tag, index) in filterTagsList(item, 2)"
                      @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                      :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index"
                      v-show="index < 4" :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }"
                      class="gap-card-number-green" :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                      <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                      {{ tag.tag }}
                      <!-- </btn> -->
                    </div>
                  </template>
                </div>
                <!-----------------End Card 2 Inside Block ---------->
                <!---------------- Card 3 Inside Block -------------->
                <div class="gap-cards-inner">
                  <template v-if="checkSectionNumber(item, 3)">
                    <div v-for="(tag, index) in filterTagsList(item, 3)"
                      @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                      :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index"
                      v-show="index < 4" :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }"
                      class="gap-card-number-green" :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                      <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                      {{ tag.tag }}
                      <!-- </btn> -->
                    </div>
                  </template>
                </div>
                <!-----------------End Card 3 Inside Block ----------->
              </div>
            </template>
          </template>
          <!-- End Big Block -->
          <!-- Section 3 For Each Card -->
          <template v-if="item.data.length < 4 && item.data.length > 2">
            <div class="gap-cards-inner">
              <template v-if="checkSectionNumber(item, 3)">
                <div v-for="(tag, index) in filterTagsList(item, 3)"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </template>
            </div>
          </template>
          <!-- Section 4 For Each Card -->
          <div v-if="item.data.length == 4" class="gap-cards-inner">
            <template v-if="checkSectionNumber(item, 4)">
              <div v-for="(tag, index) in filterTagsList(item, 4)"
                @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                {{ tag.tag }}
                <!-- </btn> -->
              </div>
            </template>
          </div>
        </div>

        <!-- Halfway Block -->
        <div v-if="checkHalfway(item)" class="halfway">
          <!-- <p>Halfway</p> -->
          <div class="gap-hole-cards">
            <div class="gap-cards-inner-hole-half">
              <div class="gap-card-hole-two halfway-tags">
                <div v-for="(tag, index) in filterHalfwayTags()"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- End Halfway Block -->
      </div>
    </template>

    <template v-for="item in gapMonitor_third">
      <div v-if="item.hole !== 0" class="hole1 hole" >
        <hr :style="{
          border: `2px solid ${item.color}`, 
          margin: '3px 5px 0 5px', 
          backgroundColor: item.color, 
          borderRadius: '5px',
          height: '1px', 
          opacity: '1 !important'
        }"/>
        <p>{{ item.displayHole ? '' : item.hole ? 'hole' : 'Halfway' }}
          <span :style="{paddingTop: item.displayHole ? '10px' : ''}"> 
            {{ item.displayHole ? item.displayHole :  item.hole ? item.hole : ''  }}
          </span>
        </p>
        <div v-if="item.hole != null" class="gap-hole-cards">
          <!-- Section 1 For Each Card -->
          <div class="gap-cards-inner">
            <template v-if="checkSectionNumber(item, 1)">
              <div v-for="(tag, index) in filterTagsList(item, 1)"
                @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                {{ tag.tag }}
                <!-- </btn> -->
              </div>
            </template>
          </div>
          <!-- Section 2 For Each Card -->
          <template v-if="item.data.length < 4 && item.data.length > 1">
            <div class="gap-cards-inner">
              <template v-if="checkSectionNumber(item, 2)">
                <div v-for="(tag, index) in filterTagsList(item, 2)"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </template>
            </div>
          </template>
          <!-- Big Block -->
          <template v-if="item.data.length == 4">
            <template v-if="checkSectionNumber(item, 2)">
              <div class="gap-cards-block">
                <!-------------- Card 2 Inside Block ----------->
                <div class="gap-cards-inner">
                  <template v-if="checkSectionNumber(item, 2)">
                    <div v-for="(tag, index) in filterTagsList(item, 2)"
                      @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                      :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index"
                      v-show="index < 4" :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }"
                      class="gap-card-number-green" :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                      <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                      {{ tag.tag }}
                      <!-- </btn> -->
                    </div>
                  </template>
                </div>
                <!-----------------End Card 2 Inside Block ---------->
                <!---------------- Card 3 Inside Block -------------->
                <div class="gap-cards-inner">
                  <template v-if="checkSectionNumber(item, 3)">
                    <div v-for="(tag, index) in filterTagsList(item, 3)"
                      @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                      :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index"
                      v-show="index < 4" :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }"
                      class="gap-card-number-green" :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                      <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                      {{ tag.tag }}
                      <!-- </btn> -->
                    </div>
                  </template>
                </div>
                <!-----------------End Card 3 Inside Block ----------->
              </div>
            </template>
          </template>
          <!-- End Big Block -->
          <!-- Section 3 For Each Card -->
          <template v-if="item.data.length < 4 && item.data.length > 2">
            <div class="gap-cards-inner">
              <template v-if="checkSectionNumber(item, 3)">
                <div v-for="(tag, index) in filterTagsList(item, 3)"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </template>
            </div>
          </template>
          <!-- Section 4 For Each Card -->
          <div v-if="item.data.length == 4" class="gap-cards-inner">
            <template v-if="checkSectionNumber(item, 4)">
              <div v-for="(tag, index) in filterTagsList(item, 4)"
                @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                {{ tag.tag }}
                <!-- </btn> -->
              </div>
            </template>
          </div>
        </div>

        <!-- Halfway Block -->
        <div v-if="checkHalfway(item)" class="halfway">
          <!-- <p>Halfway</p> -->
          <div class="gap-hole-cards">
            <div class="gap-cards-inner-hole-half">
              <div class="gap-card-hole-two halfway-tags">
                <div v-for="(tag, index) in filterHalfwayTags()"
                  @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" @click="handleSideBar(tag)"
                  :id="tag.deviceId + '_' + index + '_' + tag.section" :key="tag.deviceId + _ + index" v-show="index < 4"
                  :style="{ 'background-color': tag ? tag.gaptimeMonitorColor : '' }" class="gap-card-number-green"
                  :class="{ 'gap-card-hole-two-circle': !tag.isCart }">
                  <!-- <btn @mouseover="showTooltip(tag), openTooltip(tag.deviceId + '_' + index + '_' + tag.section)" :id="tag.deviceId + '_' + index + '_' + tag.section"> -->
                  {{ tag.tag }}
                  <!-- </btn> -->
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- End Halfway Block -->
      </div>
    </template>


    <!-- -------TOOLTIP POPOVER FOR GAPTIME MONITOR------- -->
    <b-popover triggers="hover" :target="getToolTipDeviceId" :key="getToolTipDeviceId" custom-class="gap-popover">
        <div class="widget-overlay" v-if="isLoading">
          <div class="center-overlay">
            <WhiteLoaderIcon class="" />
          </div>
        </div>
      <div class="gap-round-main">
        <el-row :gutter="10" class="gap-round-row mb-3">
          <el-col :xs="6" :sm="6" :md="6" :lg="6" :xl="6" v-if="setLoaderStatus">
            <div class="grid-content bg-purple start-info edit-number-gaptime">
              <div class="round-view-gaptime">
                <div class="round-main-box">
                  <div class="round-number-box">
                    <div class="round-box-gapmonitor"
                      :style="[{ 'background-color': tagData ? tagData.color : '' }, { 'border-radius': tagData.isCart != true ? '100%' : '' }]">
                      {{ tagData.tag }}
                    </div>
                  </div>
                  <div v-if="tagData.isProblem" class="box-img-gaptime" style="background-color: #313131 !important">
                    <img src="~@/assests/icons/problem.svg" alt="" />
                  </div>
                  <div v-else-if="tagData.isProjected" class="box-img-gaptime" style="background-color: #313131 !important">
                    <img src="~@/assests/icons/projected.svg" alt="" />
                  </div>
                  <div v-else-if="tagData.isApp" class="box-img-gaptime" style="background-color: #313131 !important">
                    <img src="~@/assests/icons/phone.svg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </el-col>

          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" v-if="!setLoaderStatus">
            <div class="grid-content bg-purple start-info players-time">
               <span class="round-bar-info"> Round Information </span>

            </div>
            
            

          </el-col>

          <el-col :xs="18" :sm="18" :md="18" :lg="18" :xl="18" v-if="setLoaderStatus">
            <div class="grid-content bg-purple start-info players-time">
              <span class="round-bar-info"> Round Information </span>
              <div class="time-hole">
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="settings-round-information-row mx-3">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current">
                      <span class="gaptime-bar" :style="{ 'background-color': tagData ? tagData.color : '' }"></span>
                      <!-- <p class="p-0 m-0"
                        >{{ getToolTipDeviceInfo ? getToolTipDeviceInfo.pace.time : '' }} mins<br />
                        <span> {{ getToolTipDeviceInfo ? getToolTipDeviceInfo.pace.text  : '' }}</span></p
                      > -->

                      <p class="p-0 m-0">
                        {{ (getToolTipDeviceInfo && getToolTipDeviceInfo.pace && getToolTipDeviceInfo.pace.time) ?? 'N/A'
                        }} mins<br />
                        <span> {{ (getToolTipDeviceInfo && getToolTipDeviceInfo.pace && getToolTipDeviceInfo.pace.text) ??
                          'N/A' }}</span>
                      </p>
                    </div>
                  </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="settings-round-information-row">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current"><img src="~@/assests/icons/round-goal.svg" alt="" />
                      <p class="p-0 m-0">{{ getToolTipDeviceInfo ? getToolTipDeviceInfo.currentTime : '' }} <br />
                        <span> Round Time</span>
                      </p>
                    </div>
                  </div>
                </el-col>
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row>
          <div v-if="!setLoaderStatus" class="d-flex justify-content-center">
            <img :src="loader" width="75" height="75">
          </div>
        </el-row>
        <!-- rapped the div for loader -->
        <div class="pe-3" v-if="setLoaderStatus">
           <div class="playes-gaptime-info mt-2">
          <p class="p-0 m-0">Players Assigned:</p>
          <p class="ps-4 ms-3 m-0">Start Info:</p>
        </div>
        <el-row :gutter="10" class="settings-players-gaptime-row">
          <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
            <div class="grid-content bg-purple start-info players-details">
              <template v-if="getToolTipDeviceInfo && getToolTipDeviceInfo.players != null">
                <p v-for="player in getToolTipDeviceInfo.players">
                  {{ player.firstname + ' ' + player.surname }}
                </p>
              </template>
              <template v-else>
                <p> No Players </p>
              </template>
            </div>
          </el-col>
          &nbsp; &nbsp;
          <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
            <div class="grid-content bg-purple start-info players-time">
              <div class="gaptime-clock"><img src="~@/assests/icons/clock-gapetime.svg" alt="" /> &nbsp;<span></span>
                {{ startTime }}
              </div>
              <div class="gaptime-clock"><img src="~@/assests/icons/hole-time.svg" alt="" /> &nbsp; <span>off Hole</span>&nbsp;
                {{ startHole }}
              </div>
            </div>
          </el-col>
        </el-row>
         <el-row>
          <span class="dashboard-location-wrap"> Location: </span>
          <div class="d-flex justify-content-center">
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="gapmonitor-fairway"
                  :style="[{ 'background-color': tagData ? tagData.color : '' }, { 'border-radius': tagData.isCart != true ? '100%' : '' }]">
                  {{ tagData.tag }}
                </div>
                <p>
                  <!-- <b>Hole {{currentHole }}</b> <br> -->
                  <span>{{ tagData.sectionName }}</span>
                </p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="settings-round-time-info">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <!-- <div class="time-line-round">
                  <span><img src="~@/assests/icons/line-round-information.svg" alt="" /> </span> <span>{{ groupAheadTime
                  }} mins </span> <span> <img src="~@/assests/icons/line-round-information.svg" alt="" /> </span>
                </div> -->

                <div class="time-line-round"
                ><span><img src="~@/assests/icons/line-round-information.svg" alt="" /> </span> <p class="m-0 round-info-text"> 
                  <span>
                    {{ groupAheadPositionalGap}}
                  </span> &nbsp; {{groupAheadTime }} mins  &nbsp;
               
                </p> 
                <span><img src="~@/assests/icons/line-round-information.svg" alt="" /> </span
              ></div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="number-teetime-round-allow"
                  :style="[{ 'background-color': groupAheadColor }, { 'border-radius': groupAheadTag.isCart != true ? '100%' : '' }]">
                  {{ groupAheadTag }}
                </div>
                <p><b>Group </b> <br />
                  <span>Ahead</span>
                </p>
              </div>
            </el-col>
          </div>
        </el-row>
        </div>

       
        
       
      </div>
    </b-popover>
    <!-- -------END TOOLTIP POPOVER FOR GAPTIME MONITOR------- -->
  </div>
</template>

<script>
import { reactive } from 'vue'
import '../../assests/css/map-dashboard.css'
import WhiteLoaderIcon from '~/components/svgs/WhiteLoaderIcon'
import { mapActions, mapGetters, mapMutations } from 'vuex'

export default {
  props: ['showSecondary', 'gapMonitorSetupData'],
  components:{
    WhiteLoaderIcon
  },
  computed: {
    ...mapGetters('gapTimeMonitor', ['getActiveRoundsData']),


    setLoaderStatus(){
      return this.$store.getters['gapTimeMonitor/getLoaderStatus']
    },
    showSecondaryTags() {
      return this.showSecondary
    },
    getToolTipDeviceInfo() {
      return this.$store.getters['gapTimeMonitor/getToolTipDeviceInfo']

    },
    getToolTipDeviceId() {
      return this.$store.getters['gapTimeMonitor/getToolTipDeviceId']
    },
    startTime: {
      get() {
        return this.getToolTipDeviceInfo ? this.getToolTipDeviceInfo.startTime : ''
      },
    },
    startHole: {
      get() {
        return this.getToolTipDeviceInfo ? this.getToolTipDeviceInfo.startHole : ''
      },
    },
    currentHole: {
      get() {
        return this.getToolTipDeviceInfo ? (this.getToolTipDeviceInfo.currentHole ? this.getToolTipDeviceInfo.currentHole.number : '0') : '0'
      },
    },
    groupAheadTime: {
      get() {
        return this.getToolTipDeviceInfo ? (this.getToolTipDeviceInfo.groupAhead ? this.getToolTipDeviceInfo.groupAhead.time : '0') : '0'
      },
    },
    groupAheadPositionalGap: {
      get() {
        return this.getToolTipDeviceInfo ? (this.getToolTipDeviceInfo.groupAhead ? this.getToolTipDeviceInfo.groupAhead.positionalGap : '0') : '0'
      },
    },
    groupAheadColor: {
      get() {
        return this.getToolTipDeviceInfo ? (this.getToolTipDeviceInfo.groupAhead ? this.getToolTipDeviceInfo.groupAhead.color : '') : ''
      },
    },
    groupAheadTag: {
      get() {
        return this.getToolTipDeviceInfo ? (this.getToolTipDeviceInfo.groupAhead ? this.getToolTipDeviceInfo.groupAhead.tag : 'No') : 'No'
      },
    },
    gapMonitor: {
      set(data) {
        this.gapMonitorData = data
      },
      get() {
        return this.gapMonitorData
      },
    },
    gapMonitor_second: {
      set(data) {
        this.gapMonitorData_second = data
      },
      get() {
        return this.gapMonitorData_second
      },
    },
    gapMonitor_third: {
      set(data) {
        this.gapMonitorData_third = data
      },
      get() {
        return this.gapMonitorData_third
      },
    },
  },
  watch: {
    getActiveRoundsData: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {
        this.getActiveRoundsList()
      },
    },
    gapMonitorSetupData: {
      handler(newValue, oldValue) {
        this.getGapCardDetails()
      },
    },
  },
  data: () => ({
    flags_color_first:null,
    flags_color_second:null,
    flags_color_third:null,
    gapMonitorData_second:[],
    gapMonitorData_third:[],
    isLoading:false,
    isCollapsed: '',
    showTooltipDeviceData: '',
    showTooltipDeviceId: '',
    setup: [],
    tagsData: reactive([]),
    gapMonitorSetup: reactive([]),
    activeRounds: reactive([]),
    gapMonitorFirstHalfData: [],
    gapMonitorSecondHalfData: [],
    gapMonitorHalfwayData: [],
    gapMonitorData: [],
    show: true,
    hide: false,
    toggleClasses: reactive({
      tagSideBar: true,
      mainmenu: true,
    }),
    tagData: reactive({
      tag: '',
      sectionName: '',
      color: '',
      isCart: '',
      isApp: '',
      isProjected: '',
      isProblem: '',
    }),
  }),
  async mounted() {
    await this.getActiveRoundsList()
    await this.getGapCardDetails()
    await this.setCurrentRoundId()
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    ...mapMutations('tagSideBar', ['setRoundId']),
    ...mapGetters('tagSideBar', ['getRoundId']),
    ...mapGetters('gapTimeMonitor', ['setToolTipDeviceInfo']),

    toggleText() {
      this.display = !this.display
    },
    pluck(arr, type = 'hole') {
      return arr.map(function (value, index, array) {
        return value.hole
      })
    },
    //--------------------CHECK SECTION NUMBER-------------------------
    checkSectionNumber(data, holeSectionNumber) {
      let sectionData = data.data
      let check
      if (holeSectionNumber == 1) {
        check = sectionData[0] ? (sectionData[0].sectionNumber == holeSectionNumber ? true : false) : false
        check = sectionData[0] ? (sectionData[0].hole !== null ? true : false) : false
        return check
      } else if (holeSectionNumber == 2) {
        check = sectionData[1] ? (sectionData[1].sectionNumber == holeSectionNumber ? true : false) : false
        check = sectionData[1] ? (sectionData[1].hole !== null ? true : false) : false
        return check
      } else if (holeSectionNumber == 3) {
        check = sectionData[2] ? (sectionData[2].sectionNumber == holeSectionNumber ? true : false) : false
        check = sectionData[2] ? (sectionData[2].hole !== null ? true : false) : false
        return check
      } else if (holeSectionNumber == 4) {
        check = sectionData[3] ? (sectionData[3].sectionNumber == holeSectionNumber ? true : false) : false
        check = sectionData[3] ? (sectionData[3].hole !== null ? true : false) : false
        return check
      }
    },
    //--------------------FILTR TAGS LIST FOR A SECTION-------------------------
    filterTagsList(data, holeSectionNumber) {
      let sectionData = data.data
      let check
      let list = []
      if (holeSectionNumber == 1) {
        check = sectionData[0] ? (sectionData[0].sectionNumber == holeSectionNumber ? sectionData[0] : []) : []
      } else if (holeSectionNumber == 2) {
        check = sectionData[1] ? (sectionData[1].sectionNumber == holeSectionNumber ? sectionData[1] : []) : []
      } else if (holeSectionNumber == 3) {
        check = sectionData[2] ? (sectionData[2].sectionNumber == holeSectionNumber ? sectionData[2] : []) : []
      } else if (holeSectionNumber == 4) {
        check = sectionData[3] ? (sectionData[3].sectionNumber == holeSectionNumber ? sectionData[3] : []) : []
      }
      list = this.tagsList(check)
      return list
    },

    //--------------------TAGS LIST-------------------------
    tagsList(data) {
      let list = []
      let activeRounds = this.getActiveRoundsData ? this.getActiveRoundsData.data : null
      //---------SHOW ALL TAGS----------------------
      if (this.showSecondaryTags == false) {
        list = activeRounds
          ? activeRounds.filter(function (item) {
            if (item.section == data.section && item.sectionName != 'Halfway' && item.primaryRound == null && item.isMarshal == undefined) {
              return item
            }
          })
          : []
      }
      //---------SHOW SECONDARY TAGS ONLY----------
      else if (this.showSecondaryTags == true) {
        list = activeRounds
          ? activeRounds.filter(function (item) {
            console.log('gapMonitor', item)
            if (item.section == data.section && item.sectionName != 'Halfway' && item.isMarshal == undefined) {
              return item
            }
          })
          : []
      }
      return list
    },
    //------------------CHECK HALFWAY BLOCKS-----------------
    checkHalfway(data) {
      if (data.holeName == 'Halfway') {
        return true
      } else {
        return false
      }
    },
    //------------------FILTER HALFWAY TAGS LIST-------------
    filterHalfwayTags() {
      let list = []
      let activeRounds = this.getActiveRoundsData ? this.getActiveRoundsData.data : null
      if (this.showSecondaryTags == true) {
        list = activeRounds
          ? activeRounds.filter(function (item) {
            if (item.sectionName == 'Halfway') {
              return item
            }
          })
          : []
      } else if (this.showSecondaryTags == false) {
        list = activeRounds
          ? activeRounds.filter(function (item) {
            if (item.sectionName == 'Halfway' && item.primaryRound == null) {
              return item
            }
          })
          : []
      }
      return list
    },
    //--------------------SET ROUND ID-------------------------
    setCurrentRoundId() {
      if (this.activeRounds.data) {
        this.setRoundId(this.activeRounds.data[0] ? this.activeRounds.data[0].roundId : 0)
      }
    },
    handleSideBar(tag){
      this.$emit("SideBarOpen",tag);
    },
    //--------------Show Tooltip for each Tag---------------------
    async showTooltip(section) {
      const id = section.roundId
      this.tagData.tag = section.tag
      this.tagData.sectionName = section.sectionName
      this.tagData.color = section.color
      this.tagData.isCart = section.isCart
      this.tagData.isApp = section.isApp
      this.tagData.isProjected = section.isProjected
      this.tagData.isProblem = section.isProblem
      this.isLoading=true
      await this.$store.dispatch('gapTimeMonitor/setToolTipDeviceInfo', id)
      this.isLoading=false;
      return
    },
    //-------------Open Tooltip------------------------------
    async openTooltip(section) {
      await this.$store.dispatch('gapTimeMonitor/setToolTipDeviceId', section)
      this.showTooltipDeviceId = section
      return
    },
    getActiveRoundsList() {
      this.activeRounds = this.getActiveRoundsData;
      return this.getActiveRoundsData
    },
    //---------------CHECK IF THREE SEPERATE NINES----------------
    checkColors(data){
      data.filter((item)=>{
        if(!this.flags_color_first){
          this.flags_color_first=item.color
        }else if(!this.flags_color_second && item.color!=this.flags_color_first && item.color!=this.flags_color_third){
          this.flags_color_second=item.color
        }else if(!this.flags_color_third && item.color!=this.flags_color_first && item.color!=this.flags_color_second){
          this.flags_color_third=item.color
        }
      })
    },
    //-------------- SETUP GAP TIME MONITOR-------------------
    async getGapCardDetails() {
      let response1 = this.gapMonitorSetupData
      console.log('gapMonitorSetupData',response1)
      this.isCollapsed = response1.data ? response1.data.collapsed : ''
      let response2
      response2 = await this.getActiveRoundsList()
      if (response1) {
        response1 = response1.data ? response1.data.sections : []
        response2 = response2.data ? response1.data : []

        var mixResult = response1
          ? response1.map((firstItem) => {
            response2
              ? response2.filter((secondItem) => {
                if (firstItem.section === secondItem.section) {
                  firstItem['another'] = secondItem
                }
              })
              : []
            return firstItem
          })
          : []
        var result = []
        var result_second = []
        var result_third = []

        await this.checkColors(mixResult);
        //first nine
        mixResult.forEach((firstItem,index) =>{
          var found = false
          result.forEach((resultItem) =>{
            if (firstItem.hole === resultItem.hole) {
              if ( firstItem.color===this.flags_color_first && Array.isArray(resultItem.data)) {
                resultItem.data.push(firstItem)
              } else if( firstItem.color===this.flags_color_first){
                resultItem.data = [firstItem]
              }
              found = true
            }
          })
          if ( firstItem.color===this.flags_color_first && !found) {
            result.push({ color: firstItem.color, hole: firstItem.hole, holeName: firstItem.holeName, data: [firstItem], displayHole: firstItem.displayHole })
          }

          // second nine
          var found_second = false
          result_second.forEach((resultItem)=> {
              if (firstItem.hole === resultItem.hole) {
              if ( firstItem.color===this.flags_color_second && Array.isArray(resultItem.data)) {
                  resultItem.data.push(firstItem)
              } else if(firstItem.color===this.flags_color_second){
                  resultItem.data = [firstItem]
              }
              found_second = true
              }
          })
          if (firstItem.color===this.flags_color_second && !found_second) {
              result_second.push({ color: firstItem.color, hole: firstItem.hole, holeName: firstItem.holeName, data: [firstItem], displayHole: firstItem.displayHole  })
          }

          // third nine
          var found_third = false
          result_third.forEach((resultItem)=>{
              if (firstItem.hole === resultItem.hole) {
              if ( firstItem.color===this.flags_color_third && Array.isArray(resultItem.data)) {
                  resultItem.data.push(firstItem)
              } else if( firstItem.color===this.flags_color_third){
                  resultItem.data = [firstItem]
              }
              found_third = true
              }
          })
          if ( firstItem.color===this.flags_color_third && !found_third) {
              result_third.push({ color: firstItem.color, hole: firstItem.hole, holeName: firstItem.holeName, data: [firstItem], displayHole: firstItem.displayHole  })
          }

        })

        this.gapMonitor = result
        this.gapMonitor_second = result_second
        this.gapMonitor_third = result_third

      }
    },
  },
}
</script>

<style scoped>
.gaptime-bar {
    height: 42px !important;
    width: 3px;
    border-radius: 4px;
}
.w-mapdashboard {
  position: absolute;
  top: 97px;
  width: -webkit-fill-available;
  background: #585757;
  border-radius: 4px;
  margin: 0px 10px 0px 4px;
  opacity: 0.2;
  height: 20px;
}
.round-info-text{
  display: flex;
  flex-direction: column;
}
.round-box-gapmonitor {
  /* Tag Red */
  padding: 0px 6px;
  background: #e93939;
  border: 1px solid #ffffff;
  display: flex;
  width: 54px !important;
  height: 54px !important;
  align-items: center;
  /* margin-left: 15px !important; */
  justify-content: center;
  font-size: 40px;
}
.gapmonitor-fairway, .number-teetime-round {
    background: #e93939;
    font-weight: 500;
    font-size: 16px;
    width: 30px;
    align-items: flex-end;
}
 .number-teetime-round, .number-teetime-round-allow {
    border: 1px solid #fff;
    font-family: "Barlow Condensed";
    font-style: normal;
    color: #fff;
    height: 24px;
    width: 24px !important;
    display: flex;
    justify-content: center;
}
.gapmonitor-fairway{
  border: 1px solid #fff;
    font-family: "Barlow Condensed";
    font-style: normal;
    color: #fff;
    height: 24px;
    width: 34px !important;
    display: flex;
    justify-content: center;
}
.round-time-watch-halfway > p {
    margin: 0;
    padding-left: 7px;
    font-family: "Roboto";
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 14px;
    color: #ffffff;
}
.box-img-gaptime img {
    height: 14px;
    width: 14px;
    margin-bottom: 4px;
}
.box-img-gaptime {
    position: absolute;
    height: 22px;
    width: 22px;
    padding: 0px 3px;
    padding-bottom: 17px;
    background: #e93939;
    left: 52px;
    border: 1px solid #ffffff;
    border-radius: 100%;
    top: -10px;
}
.time-line-round {
    font-family: "Barlow Condensed";
    font-style: normal;
    font-weight: 500;
    font-size: 18px;
    /* line-height: 100%; */
    display: flex;
    align-items: center;
    text-align: center;
    color: #ffffff;
}
.gap-popover{
  position: relative;
}
.widget-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 99999999 !important;
}
</style>
