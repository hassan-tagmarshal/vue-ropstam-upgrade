<template>
  <div class="table-scroll-wrap">
    <!-- To Make Scrollable  -->
    <div class="scroll-table">
      <!-- Table Start -->
      <!-- {{ teeTimeByDateList }} -->
      <table v-click-outside class="table table-dark table-responsive-sm size-responsive-tee"
        id="dtVerticalScrollExample" @click="showMobileMenu">
        <thead>
          <!--  Players Head Row  -->
          <tr>
            <th scope="col" v-if="getSelectedHole.hole.name == 'Shotgun' || shotgunByDate.length > 0">Hole</th>
            <th scope="col" v-else>Teetimes</th>
            <th scope="col" id="player-padding" v-if="showGolfGeniusColumn && golfGeniusTeetimesActive"></th>
            <th scope="col" id="player-padding">Tags</th>
            <th scope="col" id="player-padding"
              v-if="getSelectedHole.hole.name != 'Shotgun' && !shotgunTime && showGroupColumn">Group</th>
            <th scope="col" id="player-padding">Player 1</th>
            <th scope="col" id="player-padding">Player 2</th>
            <th scope="col" id="player-padding">Player 3</th>
            <th scope="col" id="player-padding">Player 4</th>
            <template v-if="additionalPlayersActive">
              <th scope="col" id="player-padding">Player 5</th>
              <th scope="col" id="player-padding">Player 6</th>
            </template>
            <th scope="col" id="player-padding" v-if="isCaddieVisible && caddiesActive && getSelectedHole.hole.name != 'Shotgun'">
              <template>
                <div class="d-flex justify-content-between">
                  <div class="pt-2">
                    Caddies
                  </div>
                  <div class="d-flex flex-column align-items-end table-head-caddie">
                    <span class="assign-head"> Assigned</span>
                    <span class="confirm-head"> Awaiting Confirmation</span>
                  </div>
                </div>

              </template>
            </th>
            <template>
              <template v-if="isCustomVisible && dataDirectoryActive && getSelectedHole.hole.name != 'Shotgun'">
                <template v-for="item, key in dataDirectoryFields">
                  <th scope="col" id="player-padding" :key="key">
                    {{ item.name }}
                  </th>
                </template>
              </template>
              <template v-if="getSelectedHole.hole.name == 'Shotgun' || isShotgun">
                <th scope="col" class="player-ignore" id="player-padding">Action</th>
              </template>
              <th scope="col" class="player-ignore" id="player-padding"
               v-if="isShowPlayerDataEntry && playerDataEntryActive && isPreviousDate == false ">
               <!-- v-if="&& playerDataEntry" -->
                Player Data Entry
              </th>
              <th scope="col" class="player-ignore" id="player-padding" v-if="isPreviousDate == false && ignoreGeofenceActive">
                Ignore Geofence
              </th>
            </template>
          </tr>
        </thead>

        <tbody class="td-color-list" v-click-outside>
          <!--  Players Data Row  -->

          <template v-if="displayedData && !shotgunTime">
            <tr class="item-01" v-for="data in displayedData" :key="data.id">
              <!--  Player Teetime  -->
              <th v-if="selectedHole.hole == emittedHole" scope="row" class="dropdown drop-21 ">
                <div class="instlye-14"><span class="shotgun-hole">{{ data.hole }}</span></div>
              </th>
              <td scope="row" class="dropdown drop-21 ">
                <div class="instlye-14">{{ data.time }}</div>
              </td>

              <!-- Golf Genius -->
              <td scope="row" class="dropdown drop-21 gg-cell" v-if="showGolfGeniusColumn && golfGeniusTeetimesActive">
                <div class="gg-block">
                  <img v-if="data.isGolfGenius" :src="golfGeniusLogo" alt="Golf Genius Logo" class="golf-genius-logo" />
                </div>
              </td>

              <!--  Player AddTags  -->
              <td class="dropdown position-drop">
                <div class="instlye-15" @click="openModal(), allTags(data.id, data.time)">
                  &nbsp;
                  <div v-if="data.tags == null || data.tags.length == 0">
                    <template v-if="isPreviousDate == false">
                      <img :src="addtagicon" :style="iconStyle" />
                      <span style="margin-left: 5px; width: 70px">Add Tags</span>
                    </template>
                  </div>
                  <div v-else class="items-selected-tags">
                    <div v-for="tag in filteredTags(data.tags)" :key="tag.deviceId">
                      <div
                        :class="{ 'set-align-teetime': tag.isCart, 'set-align-teetime rounded-circle': !tag.isCart }">
                        <small>{{ tag.tag.length >= 3 ? tag.tag.substring(0, 3) : tag.tag }}</small>
                      </div>
                    </div>
                    <div>
                      <span v-if="data.tags.length > 3">....</span>
                    </div>
                  </div>
                </div>
              </td>

              <!-- Group -->
              <td scope="row" class="dropdown drop-21"
                v-if="getSelectedHole.hole.name != 'Shotgun' && !shotgunTime && showGroupColumn">
                <div class="instlye-14 new-width-player">{{ data.groupDisplay }}</div>
              </td>

              <!-- Player 1  -->
              <td class="dropdown position-drop dropdown-slots" id="box" v-on:dblclick="closeDropDown">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 0) != false"
                      v-on:click="addPlayer(data.id + '_0')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_0'">
                          {{ filterPlayerSlot(data.players, 0)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            0)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 0)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            0)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                      &nbsp;
                      <img v-if="findSlot(data, 0).length"
                        v-on:click="removePlayerTeetime(data.id, findSlot(data, 0)[0]._id, findSlot(data, 0)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 0).length == 0"
                      v-on:click="addPlayer(data.id + '_0')">
                      <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect v-if="teeTimeId == data.id + '_0'" :teetimeId="data.id" :playerSlot="0"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayer" />
                  </Transition>
                </div>
              </td>
              <!-- Player 2  -->
              <td class="dropdown position-drop dropdown-slots" id="box" v-on:dblclick="closeDropDown()">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 1) != false"
                      v-on:click="addPlayer(data.id + '_1')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_1'">
                          {{ filterPlayerSlot(data.players, 1)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            1)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 1)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            1)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                      &nbsp;
                      <img v-if="findSlot(data, 1).length"
                        v-on:click="removePlayerTeetime(data.id, findSlot(data, 1)[0]._id, findSlot(data, 1)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 1).length == 0"
                      v-on:click="addPlayer(data.id + '_1')">
                      <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect v-if="teeTimeId == data.id + '_1'" :teetimeId="data.id" :playerSlot="1"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayer" />
                  </Transition>
                </div>
              </td>
              <!-- Player 3  -->
              <td class="dropdown position-drop dropdown-slots" v-on:dblclick="closeDropDown()">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 2) != false"
                      v-on:click="addPlayer(data.id + '_2')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_2'">
                          {{ filterPlayerSlot(data.players, 2)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            2)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 2)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            2)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                      &nbsp;
                      <img v-if="findSlot(data, 2).length"
                        v-on:click="removePlayerTeetime(data.id, findSlot(data, 2)[0]._id, findSlot(data, 2)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 2).length == 0"
                      v-on:click="addPlayer(data.id + '_2')">
                      <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect v-if="teeTimeId == data.id + '_2'" :teetimeId="data.id" :playerSlot="2"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayer" />
                  </Transition>
                </div>
              </td>
              <!-- Player 4  -->
              <td class="dropdown position-drop dropdown-slots">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 3) != false"
                      v-on:click="addPlayer(data.id + '_3')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_3'">
                          {{ filterPlayerSlot(data.players, 3)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            3)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 3)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            3)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                      &nbsp;
                      <img v-if="findSlot(data, 3).length"
                        v-on:click="removePlayerTeetime(data.id, findSlot(data, 3)[0]._id, findSlot(data, 3)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 3).length == 0"
                      v-on:click="addPlayer(data.id + '_3')">
                      <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect :teetimeId="data.id" :playerSlot="3" v-if="teeTimeId == data.id + '_3'"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayer" />
                  </Transition>
                </div>
              </td>
              <template v-if="additionalPlayersActive">
                <!-- Player 5 -->
                <td class="dropdown position-drop dropdown-slots" v-on:dblclick="closeDropDown()">
                  <div>
                    <div class="instlye-12 d-flex">
                      <div class="new-width-player" v-if="filterPlayerSlot(data.players, 4) != false"
                        v-on:click="addPlayer(data.id + '_4')">
                        <div>
                          <div class="player-name-tooltip" :id="data.id + '_4'">
                            {{ filterPlayerSlot(data.players, 4)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              4)[0].surname }}
                          </div>
                          <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                            @mouseleave="handleTooltipMouseLeave($event)">
                            {{ filterPlayerSlot(data.players, 4)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              4)[0].surname }}
                          </div>
                        </div>
                      </div>
                      <div class="icon-delete" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                        &nbsp;
                        <img v-if="findSlot(data, 4).length"
                          v-on:click="removePlayerTeetime(data.id, findSlot(data, 4)[0]._id, findSlot(data, 4)[0].slot)"
                          :src="deleteicon" :style="iconStyle" />
                      </div>
                      <div class="new-width" v-if="filterPlayerSlot(data.players, 4).length == 0"
                        v-on:click="addPlayer(data.id + '_4')">
                        <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                          &nbsp;
                          <img :src="addicon" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="dropdown-table">
                    <Transition name="fade">
                      <DropDownSelect :teetimeId="data.id" :playerSlot="4" v-if="teeTimeId == data.id + '_4'"
                        class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayer" />
                    </Transition>
                  </div>
                </td>
                <!-- Player 6 -->
                <td class="dropdown position-drop dropdown-slots-fixed" v-on:dblclick="closeDropDown()">
                  <div>
                    <div class="instlye-12 d-flex">
                      <div class="new-width-player" v-if="filterPlayerSlot(data.players, 5) != false"
                        v-on:click="addPlayer(data.id + '_5')">
                        <div>
                          <div class="player-name-tooltip" :id="data.id + '_5'">
                            {{ filterPlayerSlot(data.players, 5)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              5)[0].surname }}
                          </div>
                          <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                            @mouseleave="handleTooltipMouseLeave($event)">
                            {{ filterPlayerSlot(data.players, 5)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              5)[0].surname }}
                          </div>
                        </div>
                      </div>
                      <!-- {{ findSlot(data, 5) }}  -->
                      <div class="icon-delete" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                        &nbsp;
                        <img v-if="findSlot(data, 5).length"
                          v-on:click="removePlayerTeetime(data.id, findSlot(data, 5)[0]._id, findSlot(data, 5)[0].slot)"
                          :src="deleteicon" :style="iconStyle" />
                      </div>
                      <div class="new-width" v-if="filterPlayerSlot(data.players, 5).length == 0"
                        v-on:click="addPlayer(data.id + '_5')">
                        <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                          &nbsp;
                          <img :src="addicon" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="dropdown-table">
                    <Transition name="fade">
                      <DropDownSelect :teetimeId="data.id" :playerSlot="5" v-if="teeTimeId == data.id + '_5'"
                        class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayer" />
                    </Transition>
                  </div>
                </td>
              </template>

              <!--  Caddies  -->
              <td v-if="isCaddieVisible && caddiesActive" class="position-drop" @click="showDialog(data.id, 'teetime')"
                style="width: 220px !important">
                <div style="width: 210px !important">
                  <div class="switch-caddie d-flex">
                    <div class="new-width-player-caddie w-100">
                      <div v-if="checkCaddiesLength(data, 'caddies') > 0 || checkCaddiesLength(data, 'invited') > 0">
                        <div class="d-flex" style="overflow: hidden">
                          <div class="" v-for="(caddie, index) in data.caddies" :key="index">
                            <p v-if="index < 2" class="m-0 w-100 d-flex align-items-center assgin-caddie-text"
                              style="color: #87ba41; text-overflow: ellipsis; white-space: nowrap; overflow: hidden">
                              <span v-if="index == 0" class="assign-caddie-icon" />
                              <span v-else class="me-1">, </span>
                              {{ caddie.caddie }}
                            </p>
                          </div>
                          <span v-if="data.caddies.length > 2" class="assgin-caddie-text"
                            style="color: #87ba41">...</span>
                        </div>
                        <div class="d-flex" style="overflow: hidden">
                          <div v-for="(invited, index) in data.invitedCaddies" :key="index">
                            <p v-if="index < 2" class="m-0 d-flex align-items-center invite-caddie-text">
                              <span v-if="index == 0" class="invite-caddie-icon" />
                              <span v-else class="me-1">&nbsp;| </span>
                              {{ invited.caddie }}
                            </p>
                          </div>
                          <p class="invite-caddie-text" v-if="data.invitedCaddies.length > 2">...</p>
                        </div>
                      </div>
                      <template v-else>
                        <template>
                          <div class="w-100 text-center items-caddie-show">
                            <img :src="addicon" :style="iconStyle" />
                          </div>
                        </template>
                      </template>
                    </div>
                  </div>
                </div>
              </td>

              <!--  Data Fields  -->
              <template v-if="isCustomVisible && dataDirectoryActive && dataDirectoryFields.length > 0">
                <template v-for="(field, index) in dataDirectoryFields">
                  <template v-if="field.options && field.options.length > 0">
                    <td :key="index" class="position-drop">
                      <div class="instlye-18">
                        <select @change="saveDataDirectoryFields(data.id, $event.target.value, field.name)"
                          :value="selectedField(data, field.name)" :id="'dropdown-' + index" class="custom-select"
                          style="height: 48px !important; width: 100% !important">
                          <option value=""></option>
                          <option :value="option" v-for="(option, key) in field.options" :key="key">{{ option }}
                          </option>
                        </select>
                      </div>
                    </td>
                  </template>
                </template>
              </template>

              <!-- Player Data Entry -->
              <td class="dropdown position-drop drop-21" v-if="isShowPlayerDataEntry && playerDataEntryActive && isPreviousDate == false" >
              <!-- v-if=" playerDataEntry -->
                <div class="instlye-16 d-flex" style="align-items: center; justify-content: space-around">
                  <label class="switch">
                    <input type="checkbox" :disabled="isPreviousDate" v-bind:id="data.id"
                      :checked="data.playerDataEntryActive"
                      @change="updatePlayerDataEntry(data.id, data.playerDataEntryActive)" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee" :class="{ 'player-data-teetime-on': data.playerDataEntryActive, 'player-data-teetime-off': !data.playerDataEntryActive }">
                        {{ data.playerDataEntryActive ? 'On' : 'Off' }}
                      </span>
                    </span>
                  </label>
                </div>
              </td>
              <!-- End Player Data Entry -->
              <template v-if="selectedHole.hole == emittedHole">
                <td class="dropdown position-drop dropdown-slots-fixed" v-on:dblclick="closeDropDown()">
                  <div>
                    <div class="instlye-12 d-flex">
                      <div class="new-width" v-if="filterPlayerSlot(data.players, 5).length == 0"
                        v-on:click="addPlayer(data.id + '_5')">
                        <div class="icon-add" v-if="getIfCourseUsingProviders == false && isPreviousDate == false">
                          &nbsp;
                          <img :src="addicon" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </template>
              <template v-if="isPreviousDate == false && ignoreGeofenceActive">
                <!--  Player Geofance  -->
                <td class="dropdown position-drop drop-21" v-if="isPreviousDate == false">
                  <div class="instlye-16 d-flex" style="align-items: center; justify-content: space-around">
                    <label class="switch">
                      <input type="checkbox" :disabled="isPreviousDate" v-bind:id="data.id"
                        :checked="data.isIgnoreGeofence" @change="updateGeofence(data.id, data.isIgnoreGeofence)" />
                      <span class="slider round text-center">
                        <span class="switch-button-tee on" v-if="data.isIgnoreGeofence">On</span>
                        <span class="switch-button-tee off" v-else>Off</span>
                      </span>
                    </label>
                  </div>
                </td>
              </template>
            </tr>
          </template>

          <!------------ shotgunByDateData  ------------>
          <template v-if="shotgunTime">
            <tr class="item-01" v-for="(data, index) in shotgunByDate" :key="data.id">
              <!--  Player Teetime  -->
              <th scope="row" class="dropdown drop-21">
                <div class="instlye-14"><span class="shotgun-hole">{{ data.hole }}</span></div>
              </th>

              <!-- Golf Genius Shotgun -->
              <td scope="row" class="dropdown drop-21 gg-cell" v-if="showGolfGeniusColumn && golfGeniusTeetimesActive">
                <div class="gg-block">
                  <img v-if="data.isGolfGenius" :src="golfGeniusLogo" alt="Golf Genius Logo" class="golf-genius-logo" />
                </div>
              </td>

              <!--  Player AddTags  -->
              <td class="dropdow position-drop">
                <div class="instlye-15" @click="openModal(index), allTags(data.id, data.time)">
                  &nbsp;
                  <div v-if="data.tags == null || data.tags.length == 0">
                    <template v-if="isPreviousDate == false">
                      <img :src="addtagicon" :style="iconStyle" />
                      <span style="margin-left: 5px; width: 70px">Add Tags</span>
                    </template>
                  </div>
                  <div v-else class="items-selected-tags">
                    <div v-for="tag in filteredTags(data.tags)" :key="tag.deviceId">
                      <div
                        :class="{ 'set-align-teetime': tag.isCart, 'set-align-teetime rounded-circle': !tag.isCart }">
                        <small>{{ tag.tag.length >= 3 ? tag.tag.substring(0, 3) : tag.tag }}</small>
                      </div>
                    </div>
                    <div>
                      <span v-if="data.tags.length > 3">....</span>
                    </div>
                  </div>
                </div>
              </td>
              <!-- Player 1  -->
              <td class="dropdown position-drop dropdown-slots" id="box" v-on:dblclick="closeDropDown">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 0) != false"
                      v-on:click="addPlayerTime(data.id + '_0')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_0'">
                          {{ filterPlayerSlot(data.players, 0)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            0)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 0)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            0)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete">
                      &nbsp;
                      <img v-if="findSlot(data, 0).length"
                        v-on:click="removePlayerShotgunTime(data.id, findSlot(data, 0)[0]._id, findSlot(data, 0)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 0).length == 0"
                      v-on:click="addPlayerTime(data.id + '_0')">
                      <div class="icon-add">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect v-if="teeTimeId == data.id + '_0'" :teetimeId="data.id" :playerSlot="0"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayerTime" />
                  </Transition>
                </div>
              </td>
              <!-- Player 2  -->
              <td class="dropdown position-drop dropdown-slots" id="box" v-on:dblclick="closeDropDown()">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 1) != false"
                      v-on:click="addPlayerTime(data.id + '_1')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_1'">
                          {{ filterPlayerSlot(data.players, 1)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            1)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 1)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            1)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete">
                      &nbsp;
                      <img v-if="findSlot(data, 1).length"
                        v-on:click="removePlayerShotgunTime(data.id, findSlot(data, 1)[0]._id, findSlot(data, 1)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 1).length == 0"
                      v-on:click="addPlayerTime(data.id + '_1')">
                      <div class="icon-add">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect v-if="teeTimeId == data.id + '_1'" :teetimeId="data.id" :playerSlot="1"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayerTime" />
                  </Transition>
                </div>
              </td>
              <!-- Player 3  -->
              <td class="dropdown position-drop dropdown-slots" v-on:dblclick="closeDropDown()">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 2) != false"
                      v-on:click="addPlayerTime(data.id + '_2')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_2'">
                          {{ filterPlayerSlot(data.players, 2)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            2)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 2)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            2)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete">
                      &nbsp;
                      <img v-if="findSlot(data, 2).length"
                        v-on:click="removePlayerShotgunTime(data.id, findSlot(data, 2)[0]._id, findSlot(data, 2)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 2).length == 0"
                      v-on:click="addPlayerTime(data.id + '_2')">
                      <div class="icon-add">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect v-if="teeTimeId == data.id + '_2'" :teetimeId="data.id" :playerSlot="2"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayerTime" />
                  </Transition>
                </div>
              </td>
              <!-- Player 4  -->
              <td class="dropdown position-drop dropdown-slots">
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="filterPlayerSlot(data.players, 3) != false"
                      v-on:click="addPlayerTime(data.id + '_3')">
                      <div>
                        <div class="player-name-tooltip" :id="data.id + '_3'">
                          {{ filterPlayerSlot(data.players, 3)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            3)[0].surname }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ filterPlayerSlot(data.players, 3)[0].firstname + ' ' + filterPlayerSlot(data.players,
                            3)[0].surname }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete">
                      &nbsp;
                      <img v-if="findSlot(data, 3).length"
                        v-on:click="removePlayerShotgunTime(data.id, findSlot(data, 3)[0]._id, findSlot(data, 3)[0].slot)"
                        :src="deleteicon" :style="iconStyle" />
                    </div>
                    <div class="new-width" v-if="filterPlayerSlot(data.players, 3).length == 0"
                      v-on:click="addPlayerTime(data.id + '_3')">
                      <div class="icon-add">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <DropDownSelect :teetimeId="data.id" :playerSlot="3" v-if="teeTimeId == data.id + '_3'"
                      class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayerTime" />
                  </Transition>
                </div>
              </td>
              <template v-if="additionalPlayersActive">
                <!-- Player 5 -->
                <td class="dropdown position-drop dropdown-slots" v-on:dblclick="closeDropDown()">
                  <div>
                    <div class="instlye-12 d-flex">
                      <div class="new-width-player" v-if="filterPlayerSlot(data.players, 4) != false"
                        v-on:click="addPlayerTime(data.id + '_4')">
                        <div>
                          <div class="player-name-tooltip" :id="data.id + '_4'">
                            {{ filterPlayerSlot(data.players, 4)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              4)[0].surname }}
                          </div>
                          <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                            @mouseleave="handleTooltipMouseLeave($event)">
                            {{ filterPlayerSlot(data.players, 4)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              4)[0].surname }}
                          </div>
                        </div>
                      </div>
                      <div class="icon-delete">
                        &nbsp;
                        <img v-if="findSlot(data, 4).length"
                          v-on:click="removePlayerShotgunTime(data.id, findSlot(data, 4)[0]._id, findSlot(data, 4)[0].slot)"
                          :src="deleteicon" :style="iconStyle" />
                      </div>
                      <div class="new-width" v-if="filterPlayerSlot(data.players, 4).length == 0"
                        v-on:click="addPlayerTime(data.id + '_4')">
                        <div class="icon-add">
                          &nbsp;
                          <img :src="addicon" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="dropdown-table">
                    <Transition name="fade">
                      <DropDownSelect :teetimeId="data.id" :playerSlot="4" v-if="teeTimeId == data.id + '_4'"
                        class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayerTime" />
                    </Transition>
                  </div>
                </td>
                <!-- Player 6 -->
                <td class="dropdown position-drop dropdown-slots-fixed" v-on:dblclick="closeDropDown()">
                  <div>
                    <div class="instlye-12 d-flex">
                      <div class="new-width-player" v-if="filterPlayerSlot(data.players, 5) != false"
                        v-on:click="addPlayerTime(data.id + '_5')">
                        <div>
                          <div class="player-name-tooltip" :id="data.id + '_5'">
                            {{ filterPlayerSlot(data.players, 5)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              5)[0].surname }}
                          </div>
                          <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                            @mouseleave="handleTooltipMouseLeave($event)">
                            {{ filterPlayerSlot(data.players, 5)[0].firstname + ' ' + filterPlayerSlot(data.players,
                              5)[0].surname }}
                          </div>
                        </div>
                      </div>
                      <div class="icon-delete">
                        &nbsp;
                        <img v-if="findSlot(data, 5).length"
                          v-on:click="removePlayerShotgunTime(data.id, findSlot(data, 5)[0]._id, findSlot(data, 5)[0].slot)"
                          :src="deleteicon" :style="iconStyle" />
                      </div>
                      <div class="new-width" v-if="filterPlayerSlot(data.players, 5).length == 0"
                        v-on:click="addPlayerTime(data.id + '_5')">
                        <div class="icon-add">
                          &nbsp;
                          <img :src="addicon" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="dropdown-table">
                    <Transition name="fade">
                      <DropDownSelect :teetimeId="data.id" :playerSlot="5" v-if="teeTimeId == data.id + '_5'"
                        class="dropdown-content position-drop-show" @playerSelected="showSelectedPlayerTime" />
                    </Transition>
                  </div>
                </td>
              </template>

              <!--  Caddies  -->
              <td v-if="isCaddieVisible" class="position-drop" @click="showDialog(data.id, 'shotgunByTime')"
                style="width: 220px !important">
                <div style="width: 210px !important">
                  <div class="switch-caddie d-flex">
                    <div class="new-width-player-caddie w-100">
                      <div v-if="checkCaddiesLength(data, 'caddies') > 0 || checkCaddiesLength(data, 'invited') > 0">
                        <div class="d-flex" style="overflow: hidden">
                          <div class="" v-for="(caddie, index) in data.caddies" :key="index">
                            <p v-if="index < 2" class="m-0 w-100 d-flex align-items-center assgin-caddie-text"
                              style="color: #87ba41; text-overflow: ellipsis; white-space: nowrap; overflow: hidden">
                              <span v-if="index == 0" class="assign-caddie-icon" />
                              <span v-else class="me-1">, </span>
                              {{ caddie.caddie }}
                            </p>
                          </div>
                          <span v-if="data.caddies.length > 2" class="assgin-caddie-text"
                            style="color: #87ba41">...</span>
                        </div>
                        <div class="d-flex" style="overflow: hidden">
                          <div v-for="(invited, index) in data.invitedCaddies" :key="index">
                            <p v-if="index < 2" class="m-0 d-flex align-items-center invite-caddie-text">
                              <span v-if="index == 0" class="invite-caddie-icon" />
                              <span v-else class="me-1">&nbsp;| </span>
                              {{ invited.caddie }}
                            </p>
                          </div>
                          <p class="invite-caddie-text" v-if="data.invitedCaddies.length > 2">...</p>
                        </div>
                      </div>
                      <template v-else>
                        <template>
                          <div class="w-100 text-center items-caddie-show">
                            <img :src="addicon" :style="iconStyle" />
                          </div>
                        </template>
                      </template>
                    </div>
                  </div>
                </div>
              </td>

              <!--  Data Fields  -->
              <template v-if="isCustomVisible && dataDirectoryActive && dataDirectoryFields.length > 0">
                <template v-for="(field, index) in dataDirectoryFields">
                  <template v-if="field.options && field.options.length > 0">
                    <td :key="index" class="position-drop">
                      <div class="instlye-18">
                        <select @change="saveDataDirectoryFields(data.id, $event.target.value, field.name)"
                          :value="selectedField(data, field.name)" :id="'dropdown-' + index" class="custom-select"
                          style="height: 48px !important; width: 100% !important">
                          <option value=""></option>
                          <option :value="option" v-for="(option, key) in field.options" :key="key">{{ option }}
                          </option>
                        </select>
                      </div>
                    </td>
                  </template>
                </template>
              </template>

              <!--   Action -->
              <th class="position-drop">
                <div class="instlye-14 pointer shout-add-action">
                  <div class="shout-add-action" v-if="!hasGroupB(data) && !isGroupB(data)">
                    <div class="icon-add">
                      &nbsp;
                      <img :src="addgreenicon" :style="iconStyle" />
                    </div>
                    <div class="shotgun-action add_b_group" @click="createB(data.id)"> <span>Add B Group</span></div>
                  </div>
                  <div class="shout-add-action" v-else-if="hasGroupB(data)">
                    <div class="icon-add">
                      &nbsp;
                      <img :src="removeIcon" :style="iconStyle" />
                    </div>
                    <div class="shotgun-action add_b_group remove_b_group d-flex justify-content-between"
                      @click="removeB(data.id)">
                      <span class="action-space">Remove B Group</span>
                      <div class="action-reload">
                        <div class="icon-add">
                          &nbsp;
                          <img :src="reloadAction" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </th>
              <!-- Player Data Entry -->
              <td class="dropdown position-drop drop-21" v-if="isShowPlayerDataEntry && playerDataEntryActive && isPreviousDate == false">
                <div class="instlye-16 d-flex" style="align-items: center; justify-content: space-around">
                  <label class="switch">
                    <input type="checkbox" :disabled="isPreviousDate" v-bind:id="data.id"
                      :checked="data.playerDataEntryActive"
                      @change="updatePlayerDataEntry(data.id, data.playerDataEntryActive, index)" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee" :class="{ 'on-shotgun': data.playerDataEntryActive }">
                        {{ data.playerDataEntryActive ? 'On' : 'Off' }}
                      </span>
                    </span>
                  </label>
                </div>
              </td>
              <!-- End Player Data Entry -->
              <template v-if="isPreviousDate == false && ignoreGeofenceActive">
                <!--  Player Geofance  -->
                <td class="dropdown position-drop drop-21">
                  <div class="instlye-16 d-flex" style="align-items: center; justify-content: space-around">
                    <label class="switch">
                      <input type="checkbox" :disabled="isPreviousDate" :checked="data.isIgnoreGeofence"
                        v-bind:id="data.id" @change="updateGeofence(data.id, data.isIgnoreGeofence, index)" />
                      <span class="slider round text-center">
                        <span class="switch-button-tee on" v-if="data.isIgnoreGeofence">On</span>
                        <span class="switch-button-tee off" v-else>Off</span>
                      </span>
                    </label>
                  </div>
                </td>
              </template>
            </tr>
          </template>

          <!------------ Empty Shotgun ----To be completed ------------>
          <template v-if="getSelectedHole.hole.name == 'Shotgun' && !shotgunTime">
            <!-- About to Load...! -->
            <tr class="item-01" v-for="(data, index) in shotgunRowData" :key="index">
              <th scope="row" class="dropdown drop-21">
                <div class="instlye-14"><span class="shotgun-hole"> {{ data.holeNumber }} </span></div>
              </th>
              <!--  Player AddTags  -->
              <td class="dropdow position-drop">
                <div class="instlye-15" @click="openModal(index), allShotgunTags(data.holeNumber)">
                  &nbsp;
                  <div v-if="data.tags == null || data.tags.length == 0">
                    <template v-if="isPreviousDate == false">
                      <img :src="addtagicon" :style="iconStyle" />
                      <span style="margin-left: 5px; width: 70px">Add Tags</span>
                    </template>
                  </div>
                  <div v-else class="items-selected-tags">
                    <div v-for="tag in filteredTags(data.tags)" :key="tag.deviceId">
                      <div
                        :class="{ 'set-align-teetime': tag.isCart, 'set-align-teetime rounded-circle': !tag.isCart }">
                        <small>{{ tag.tag.length >= 3 ? tag.tag.substring(0, 3) : tag.tag }}</small>
                      </div>
                    </div>
                    <div>
                      <span v-if="data.tags.length > 3">....</span>
                    </div>
                  </div>
                </div>
              </td>
              <!-- Players -->
              <td 
                class="dropdown position-drop dropdown-slots" 
                id="box" 
                v-for="(player, playerIndex) of additionalPlayersActive ? data.players : data.players.slice(0, 4)"
                :key="playerIndex" v-on:dblclick="player.isDropdownOpen = false"
              >
                <div>
                  <div class="instlye-12 d-flex">
                    <div class="new-width-player" v-if="player.data">
                      <div>
                        <div class="player-name-tooltip">
                          {{ player.data.name }}
                        </div>
                        <div class="div-control player-name" @mouseenter="handleTooltipMouseEnter($event)"
                          @mouseleave="handleTooltipMouseLeave($event)">
                          {{ player.data.name }}
                        </div>
                      </div>
                    </div>
                    <div class="icon-delete" v-if="player.data">
                      &nbsp;
                      <img v-if="player.data" v-on:click="removeShoutGunPlayer(data, playerIndex)" :src="deleteicon"
                        :style="iconStyle" />
                    </div>
                    <div class="new-width-shotgun" v-if="!player.data" @click="openDropDown(data, index, playerIndex)">
                      <div class="icon-add" v-if="!player.data">
                        &nbsp;
                        <img :src="addicon" :style="iconStyle" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-table">
                  <Transition name="fade">
                    <ShotgunDropdownSelect v-if="player.isDropdownOpen" :playerSlot="0"
                      class="dropdown-content position-drop-show" @playerSelected="selectedGunshotPlayer"
                      @newPlayerAdded="addNewPlayerToTable" @hideDropdown="hideDropdown" />
                  </Transition>
                </div>
              </td>

              <!--   Action -->
              <th class="position-drop">
                <div class="instlye-14 pointer shout-add-action">
                  <div v-show="!data.isBGroup && !data.hasParent" class="shout-add-action"
                    @click="addGroupBRow(data, index)">
                    <div class="icon-add">
                      &nbsp;
                      <img :src="addgreenicon" :style="iconStyle" />
                    </div>
                    <div class="shotgun-action add_b_group"> <span>Add B Group</span></div>
                  </div>
                  <div v-if="data.hasParent" class="shout-add-action" @click="removeGroupBRow(data, index)">
                    <div class="icon-add">
                      &nbsp;
                      <img :src="removeIcon" :style="iconStyle" />
                    </div>
                    <div class="shotgun-action add_b_group remove_b_group d-flex justify-content-between"> <span
                        class="action-space">Remove B Group</span>

                      <div class="action-reload">
                        <div class="icon-add">
                          &nbsp;
                          <img :src="reloadAction" :style="iconStyle" />
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </th>
              <!-- Player Data Entry -->
              <td class="dropdown position-drop drop-21" v-if="isShowPlayerDataEntry && playerDataEntryActive && isPreviousDate == false">
                <div class="instlye-16 d-flex" style="align-items: center; justify-content: space-around">
                  <label class="switch">
                    <input type="checkbox" v-model="isPlayerDataEntryActive[index]" 
                    @change="playerDataEntryChanged(index, isPlayerDataEntryActive[index])"/>
                    <span class="slider round text-center">
                      <span class="switch-button-tee" :class="{ 'on-shotgun': isPlayerDataEntryActive[index], 'off-shotgun': !isPlayerDataEntryActive[index] }">
                          {{ isPlayerDataEntryActive[index] ? 'On' : 'Off' }}
                        </span>
                    </span>
                  </label>
                </div>
              </td>
              <!-- End Player Data Entry -->
              <template v-if="isPreviousDate == false && ignoreGeofenceActive">
                <!--  Player Geofance  -->
                <td class="dropdown position-drop drop-21">
                  <div class="instlye-16 d-flex" style="align-items: center; justify-content: space-around">
                    <label class="switch">
                      <input type="checkbox" v-model="switchStatuses[index]"
                        @change="updateSwitchStatus(index, switchStatuses[index])" />

                      <span class="slider round text-center">
                        <span class="switch-button-tee" :class="{ 'on-shotgun': switchStatuses[index], 'off-shotgun': !switchStatuses[index] }">
                          {{ switchStatuses[index] ? 'On' : 'Off' }}
                        </span>
                      </span>
                    </label>
                  </div>
                </td>
              </template>
            </tr>
          </template>

          <!--  Players Row End -->
        </tbody>
      </table>
      <!-- Table Ends -->
      <!-- Table Modal Start -->

      <div>
        <b-modal v-model="modalShowTee" id="modal-lg" size="lg" title="ASSIGN TAG" class="modal-size-tag">

          <template #modal-header>
            <div class="d-tee-modal">
              <h4 style="color: #fff; font-family: Barlow Condensed; padding: 0 !important; margin: 0 !important">
                ASSIGN TAG </h4>
              <h6 class="d-flex align-items-center" style="color: #fff;
                font-size: 22px;
                font-weight: 400;
                padding: 0 !important; margin: 0 !important;
                align-items: flex-end !important">
                <img :src="timecart" :style="iconStyle1" /> &nbsp; Teetime: &nbsp;
                <h3 class="m-0 p-0" style="font-size: 32px; font-family: 'Barlow Condensed'"> {{ modalTeeTime ||
                  'SHOTGUN' }} </h3>
              </h6>
            </div>
          </template>
          <AddTags :teeTimeIdForTags="teeTimeIdForTags" :shotgunIdForTags="shotgunIdForTags" />

          <template #modal-footer>
            <button @click="; (modalShowTee = !modalShowTee), clearTeetimeTags()"
              class="btn btn- btn-sm m-1 btn-hover-2" style="color: #89bf40;
              padding: 10px 25px 10px 25px"> Clear </button>
            <button @click="assignTagsAndCloseModal" v-b-modal.modal-close_visit class="btn btn-success btn-sm m-1"
              style="background: #89bf40;
              padding: 10px 25px 10px 25px">
              <img :src="addtagicon" :style="iconStyle" /> &nbsp; Assign Selected Tags
            </button>
          </template>
        </b-modal>
      </div>
      <!-- Table Modal Ends -->
      <template>
        <CaddieTeetime @toggleDialog="toggleDialog" @assignedInvitedCaddies="assignedInvitedCaddies"
          :dialogVisible="dialogVisible" v-if="dialogVisible" :teetimeForCaddie="teetimeForCaddie"
          :teetimeIdforCaddie="teetimeIdforCaddie" />
      </template>
    </div>

    <el-dialog class="delete-dialog" :visible.sync="deleteConfirmation" width="32%" height="30%">
      <span class="delete-text-modal d-flex justify-content-center mb-2 mt-2">
        Are you sure you want to delete this Shotgun?
      </span>
      <span slot="footer" class="dialog-footer">
        <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
          <el-button @click="confirmDelete()" class="goaltime-delete" :loading="isDeleting" :disabled="isDeleting">
            <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon" />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
        </div>
      </span>
    </el-dialog>

    <div v-if="!isPreviousDate">
      <span v-if="getSelectedHole.hole.name == 'Shotgun'" slot="footer" class="save-undo-shotgun">
        <span class="me-4 clear-sheet pointer" @click="clearTeesheet">Clear Teesheet</span>
      </span>
      <span v-else-if="getSelectedHole.hole != '' && !getSelectedHole.hole.name" slot="footer"
        class="save-undo-shotgun">
        <el-button @type="primary" @click="deleteConfirmation = !deleteConfirmation" class="delete-shotgun">
          <img :src="deleteIconWhite" alt="Remove Icon" />
          Delete shotgun
        </el-button>
      </span>
    </div>
  </div>
</template>

<script>
// Import Components
import AddTags from '../AddTags.vue'
import CaddieTeetime from './CaddieTeetime.vue'
import DropDownSelect from '../DropDownSelect.vue'
import ShotgunDropdownSelect from '../ShotgunDropdownSelect.vue'
import { useTeetimes } from '../../../composables/useTeetimes'
import { reactive, ref } from 'vue'
import { mapGetters, mapActions, mapMutations } from 'vuex'

export default {
  //-------------Receive the visibility prop from the parent---------------

  props: {
    shotgunTime: {
      type: String,
      default: null,
    },
    emittedHole: {
      type: String,
      default: null,
    },
    isCustomVisible: Boolean,
    isCaddieVisible: Boolean,
  },
  //-------------Get Components---------------
  components: {
    AddTags,
    DropDownSelect,
    ShotgunDropdownSelect,
    CaddieTeetime,
  },
  setup() {
    const { reloadTable } = useTeetimes()
    return {
      reloadTable,
    }
  },
  async mounted() {
    await this.$store.dispatch('teetimes/setTodaysDate')
    await this.todaysTeetimes()
    this.checkIfPreviousDate()
    this.$store.commit('shotgun/setHoleNumbers')
  },

  watch: {
    shotgunByDate: {
      immediate: true,
      handler() {
        this.displayedData = []
      },
    },
    getShotgunType: {
      handler() {
        this.$store.commit('shotgun/setHoleNumbers')
      },
    },
    getTeeTimeByDateList: {
      immediate: true,
      deep: true,
      handler(newValue) {
        this.listData = newValue
      },
    },
    handleClearTeetime() {
      this.clearTeesheet()
    },
    shotgunRowData: {
      deep: true,
      handler(newValue) {
        const groupA = []
        const groupB = []
        for (let i = 0; i < newValue.length; i++) {
          let element = newValue[i]
          if (element.tags.length) {
            groupA.push({
              hole: parseInt(element.holeNumber),
              devices: element.tags.map(t => t.id || t.deviceId),
              players: element.players.filter(p => p.data && p.data.id).map(p => p.data.id),
              isIgnoreGeofence: element.isIgnoreGeofence,
              isPlayerDataEntryActive: element.isPlayerDataEntryActive,
            })

            if (element.isBGroup) {
              let element = newValue[i + 1]
              if (element.tags.length) {
                groupB.push({
                  hole: parseInt(element.holeNumber),
                  devices: element.tags.map(t => t.id || t.deviceId),
                  players: element.players.filter(p => p.data && p.data.id).map(p => p.data.id),
                  isIgnoreGeofence: element.isIgnoreGeofence,
                  isPlayerDataEntryActive: element.isPlayerDataEntryActive,
                })
              }
            }
          }
          if (element.isBGroup) i++
        }
        this.$store.commit('shotgun/setShotgunRowData', { groupA, groupB })
      },
    },
    selectedDate: {
      immediate: true,
      deep: true,
      handler(newVal, oldVal) {
        this.checkIfPreviousDate()
      },
    },
    modifiedResponse: {
      deep: true,
      handler(newModifiedResponse) {
        const structuredData = this.structureData(newModifiedResponse)
        this.setDisplayedData(structuredData)
      },
    },
    getTeetimesCleared: {
      immediate: true,
      handler(newValue) {
        if (newValue === true) {
          this.todaysTeetimes()
        }
      },
    },
  },
  computed: {
    ...mapGetters('teetimes', ['getTeetimeByHoleList', 'getTeeTimeByDateList', 'getSelectedHole', 'getSelectedDate', 'getInitialHoleVal', 'getTeetimesCleared', 'getCartTagsList', 'getWalkerTagsList']),
    ...mapGetters('shotgun', ['getShotgunType', 'getLastNine', 'getSelectedTime', 'getGoalTime', 'getStartSection', 'getClearTeetime', 'getShotgunTeetimes', 'getShotgunByDate', 'getShotgunRowData']),
    isShotgun() {
      return this.getSelectedHole.hole != '' && typeof this.getSelectedHole.hole === 'string'
    },
    isShowPlayerDataEntry() {
      return this.$store.getters['teetimes/getPlayerDataEntry'];
    },
    shotgunByDate() {
      return this.$store.getters['shotgun/getShotgunByDate']
    },
    handleClearTeetime() {
      return this.getClearTeetime
    },
    teeTimeByDateList: {
      get() {

        if (this.selectedHole.hole == '') {
          return this.listData.filter(item => item.startSection === this.getInitialHoleVal)
        } else {
          return this.getTeetimeByHoleList
        }
      },
      set(data) {
        if (this.selectedHole.hole == '') {
          this.listData = data
        } else {
          this.getTeetimeByHoleList = data
        }
      },
    },
    
    isShowHoleColumn() {
      return this.selectedHole.hole === 'Shotgun' || this.isValidTimeFormat(this.selectedHole.hole)
    },

    // displayedData() {
    //   return this.$store.state.teetimes.displayedData
    // },
    selectedDate() {
      return this.$store.getters['teetimes/getSelectedDate']
    },
    selectedHole() {
      return this.$store.getters['teetimes/getSelectedHole']
    },
    shotgunData() {
      return this.$store.getters['teetimes/getSelectedHole']
    },
    teetimeSetup() {
      return this.$store.getters['teetimes/getTeetimeSetup']
    },
    dataDirectoryFields: {
      get() {
        const setup = this.$store.getters['teetimes/getTeetimeSetup']
        if (setup && setup.dataDirectoryFields && setup.dataDirectoryFields.fields) {
          return setup.dataDirectoryFields.fields;
        } else {
          return [];
        }
      },
    },
    displayedData: {
      get() {
        if (this.selectedHole.hole === 'Shotgun' && this.selectedHole.time !== undefined && this.selectedHole.time.trim() !== '') {
          return this.modifiedResponse
        } else {
          return this.teeTimeByDateList
        }
      },
      set(data) {
        if (this.selectedHole.hole === 'Shotgun' && this.modifiedResponse) {
          return (this.modifiedResponse = data)
        } else {
          return (this.teeTimeByDateList = data)
        }
      },
    },
    getTodaysDate() {
      return this.$store.getters['teetimes/getTodaysDate']
    },
    getIfCourseUsingProvider() {
      return this.$store.getters['teetimes/getIfCourseUsingProvider']
    },
    shotgunRowData() {
      return this.getShotgunTeetimes
    },
    getIfCourseUsingProviders: {
      get() {
        let res = this.$store.getters['teetimes/getIfCourseUsingProvider']
        return res.status
      },
    },
    showGroupColumn() {
      // Only display Group column if at least one of the teetimes groupDisplay is not null.
      return this.teeTimeByDateList && this.teeTimeByDateList.filter(item => item.groupDisplay != null).length
    },
    // showGolfGeniusColumn() {
    //   return this.getTeeTimeByDateList.some(item => item.isGolfGenius) || (this.shotgunTime && this.getShotgunByDate.some(item => item.isGolfGenius));
    // }
    showGolfGeniusColumn() {
      return (
        Array.isArray(this.getTeeTimeByDateList) && this.getTeeTimeByDateList.some(item => item.isGolfGenius)
      ) ||
        (
          this.shotgunTime && Array.isArray(this.getShotgunByDate) && this.getShotgunByDate.some(item => item.isGolfGenius)
        );
    },
    additionalPlayersActive() {
      return this.teetimeSetup?.teetimesDisplay?.additionalPlayers?.active;
    },
    caddiesActive() {
      return this.teetimeSetup?.teetimesDisplay?.caddies?.active;
    },
    dataDirectoryActive() {
      return this.teetimeSetup?.teetimesDisplay?.dataDirectory?.active;
    },
    golfGeniusTeetimesActive() {
      return this.teetimeSetup?.teetimesDisplay?.golfGeniusTeetimes?.active;
    },
    ignoreGeofenceActive() {
      return this.teetimeSetup?.teetimesDisplay?.ignoreGeofenceToggle?.active;
    },
    playerDataEntryActive() {
      return this.teetimeSetup?.teetimesDisplay?.playerDataEntry?.active;
    },
  },
  data() {
    return {
      golfGeniusLogo: require('../../../assests/logos/gg-logo.svg'),
      deleteConfirmation: false,
      isDeleting: false,
      shotgunByDateToggle: [],
      shotgunByDateData: [],
      isPlayerDataEntryActive: [],
      switchStatuses: [],
      teetimeForCaddie: '',
      isPreviousDate: true,
      dialogVisible: false,
      teetimeIdforCaddie: '',
      modifiedResponse: null,
      tempShoutGunValue: 0,
      merge: [],
      receivedTags: [],
      listData: ref([]),
      date: '',
      teeTimeIdForTags: '',
      shotgunIdForTags: '',
      removePlayerForm: reactive({
        teetimeId: '',
        playerId: '',
        slot: '',
      }),
      selectedData: reactive({
        date: '',
        hole: '',
      }),
      clearTagsForm: reactive({
        teetimeId: '',
        devices: [],
      }),
      genderArray: reactive([]),
      guestArray: reactive([]),
      player: null,
      teeTimeId: '',
      modalShowTee: false,
      modalTeeTime: '',
      //-------------Add Icons-------------------
      addicon: require('../../../assests/icons/add.svg'),
      addgreenicon: require('../../../assests/icons/addGroupTeetime.svg'),
      removeIcon: require('../../../assests/icons/remove-icon.svg'),
      reloadAction: require('../../../assests/icons/action-shotgun.svg'),
      addtagicon: require('../../../assests/icons/addtag.svg'),
      timecart: require('../../../assests/icons/clock.svg'),
      deleteicon: require('../../../assests/icons/delete.svg'),
      deleteIconWhite: require('../../../assests/img/delete-svg.svg'),
      //-------------Icon Styling-----------------
      iconStyle: {
        color: 'white',
      },
      iconStyle1: {
        color: 'white',
        width: '26px',
        height: '26px',
      },
    }
  },
  methods: {
    ...mapMutations('shotgun', ['setDisplayedData']),
    checkTagsForTeetime() {
      const target = this.listData ? this.listData.find(item => item.id === this.teeTimeIdForTags) : null;
      const shotgunTarget = this.shotgunRowData.find(item => item.holeNumber === this.shotgunIdForTags);
      if (shotgunTarget) {
        return Array.isArray(shotgunTarget.tags) && shotgunTarget.tags.length > 0;
      }
      return target && Array.isArray(target.tags) && target.tags.length > 0;
    },
    assignTagsAndCloseModal() {
      if (this.checkTagsForTeetime()) {
        this.modalShowTee = false;
      } else {
        this.$vToastify.error('You haven\'t selected any tags.');
      }
    },
    async confirmDelete() {
      this.isDeleting = true
      const success = await this.$store.dispatch('shotgun/delete', {
        date: this.getSelectedDate.date,
        time: this.getSelectedHole.hole,
      })
      if (success) {
        this.$emit('shotgunDeleted');
        this.$vToastify.success('Shotguns successfully deleted')
      } else {
        this.$vToastify.error('Error deleting shotgun')
      }
      this.deleteConfirmation = false
      this.isDeleting = false
    },

    hasGroupB(data) {
      return data.groupA !== null && this.shotgunByDate.some(item => item.id === data.groupA);
    },
    isGroupB(data) {
      return this.shotgunByDate.some(item => item.groupA === data.id);
    },
    async removeB(id) {
      try {
        await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/removeTeeTimeById/${id}`)
        this.$store.commit('shotgun/setShotgunByDate', this.shotgunByDate.filter(item => item.id !== id))
        this.$vToastify.success('Group B Removed')
      } catch (error) {
        this.$vToastify.error('Error Removing Group B')
        console.error('Error occurred while removing record:', error)
      }
    },
    async createB(id) {
      const success = await this.$store.dispatch('shotgun/createB', id)
      if (success) {
        this.$vToastify.success('Group B Created')
      } else {
        this.$vToastify.error('Error Creating Group B')
      }
    },
    // ---------Clear tags and player data from shotgunRowData--------
    clearTeesheet() {
      this.switchStatuses = []
      this.$store.commit('shotgun/clearTeesheet')
    },
    addNewPlayerToTable(playerData) {
      const playerDataObject = {
        id: playerData.id,
        name: `${playerData.firstname} ${playerData.surname}`,
      }
      this.selectedGunshotPlayer(playerDataObject)
    },
    updateSwitchStatus(index, status) {
      this.$store.commit('shotgun/updateShotgunTeetimeGeoFence', { index, isIgnoreGeofence: status })
    },
    playerDataEntryChanged(index, status) {
      this.$store.commit('shotgun/updateShotgunTeetimePlayerDataEntry', { index, isPlayerDataEntryActive: status })
    },
    async deleteShotgun() {
      // TODO:: Do not delete shotguns from pre days and the ones that have already started
    },
    addGroupBRow(data, index) {
      this.$vToastify.removeToast()
      this.$store.commit('shotgun/addGroupBRow', { index, ...data })
      this.$vToastify.success('Group B Added')
    },
    removeGroupBRow(data, index) {
      this.$vToastify.removeToast()
      this.$store.commit('shotgun/removeGroupBRow', index)
      this.$vToastify.success('Removed Group B')
    },
    openDropDown(data, index, playerIndex) {
      /**
       * Hide all other players DropDowns
       * Loop through all the data rows, then loop through the keys of each row's object
       * Check if a key's name contain a 'player' then make that key's 'isDropdownOpen' attribute false
       */
      this.shotgunRowData.forEach((row, index) => {
        if (index != playerIndex) {
          row.players[playerIndex].isDropdownOpen = false
        }
      })
      this.$store.commit('shotgun/openDropDown', { data, playerIndex })
      this.tempShoutGunValue = { index, playerIndex }
    },
    removeShoutGunPlayer(data, playerIndex) {
      this.$store.commit('shotgun/removeShotgunTeetimePlayer', { teetimeIndex: this.shotgunRowData.indexOf(data), playerIndex })
      this.$forceUpdate()
    },
    isValidTimeFormat(time) {
      const timeRegex = /^\d{2}:\d{2}$/
      return timeRegex.test(time)
    },

    //-------------Grab Selected Option-------------
    selectedField(data, key) {
      let selected = '';
      // TODO
      // Remove below line after dataDirectoryFields added to the shotGunByDate API response
      data.dataDirectoryFields = data.dataDirectoryFields || []

      const field = data.dataDirectoryFields.find((field) => field.key === key)
      if (field) {
        selected = field.value;
      }
      return selected;
    },
    // ------------------- ADD ASSIGNED/INVITED CADDIES -----------
    async assignedInvitedCaddies() {
      // Update ShotgunByTime Assigned and Invited Caddies
      if (this.shotgunTime) {
        // Fetched newly assigned and invited caddies
        this.$emit("updateShotgunByTimeCaddies")
      }
      // Update Teetime Assigned and Invited Caddies
      else {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.getTodaysDate)
      }
    },
    //----------------- Check Caddies Length -----------------
    checkCaddiesLength(data, type) {
      let caddiesLength
      if (type == 'caddies') {
        caddiesLength = data.caddies ? data.caddies.length : 0
      } else if (type == 'invited') {
        caddiesLength = data.invitedCaddies ? data.invitedCaddies.length : 0
      }
      return caddiesLength
    },
    structureData(data) {
      const groupA = []
      const groupB = []
      

      data.forEach((entry) => {
        const hole = entry.hole.replace(/A$|B$/, '')
        if (entry.groupA === null) {
          groupA.push({
            hole,
            devices: entry.tags.map((tag) => tag.deviceId),
            players: entry.players.map((player) => player._id),
          })
        } else {
          groupB.push({
            hole,
            devices: entry.tags.map((tag) => tag.deviceId),
            players: entry.players.map((player) => player._id),
          })
        }
      })
      return { groupA, groupB }
    },
    //---------------ACTION COLUMN SETUP--------------------
    checkGroupAssociation() {
      const results = []
      this.displayedData.forEach((element, index, arr) => {
        const id = element.id
        const isGroupA = element.groupA !== null
        const isPresentInOtherRecords = arr.some((record, i) => i !== index && record.groupA === id)
        if (!isGroupA && !isPresentInOtherRecords) {
          results.push('Add B Group')
        } else if (isGroupA) {
          results.push('Remove Group B')
        } else {
          results.push('')
        }
      })
      return results
    },
    //---------------- CREATE GROUP - B ------------------------
    async createGroupB(groupAId) {
      try {
        const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/createGroupB/${groupAId}`)
      } catch (error) { }
    },
    //----------------- REMOVE GROUP - B ------------------------
    async removeTeeTimeById(id) {
      try {
        const response = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/shotgun/removeTeeTimeById/${id}`)
      } catch (error) { }
    },
    showDialog(id, type) {
      if (this.isPreviousDate == true) {
        return
      }
      this.dialogVisible = true
      this.teetimeIdforCaddie = id

      // Teetime Caddies
      if (type == 'teetime') {
        this.displayedData.map((item) => {
          if (item.id == id) {
            this.teetimeForCaddie = item
          }
        })
      }
      // Shotgun By Time Caddies
      else {
        this.shotgunByDate.map((item) => {
          if (item.id == id) {
            this.teetimeForCaddie = item
          }
        })
      }

    },
    toggleDialog() {
      this.dialogVisible = !this.dialogVisible
    },
    ...mapActions('teetimes', ['setTeetimeListData']),
    handleTooltipMouseEnter(event) {
      if (event.target.scrollWidth > event.target.clientWidth) {
        event.target.previousElementSibling.style.visibility = 'visible'
      }
    },
    handleTooltipMouseLeave(event) {
      event.target.previousElementSibling.style.visibility = 'hidden'
    },
    openModal(index) {
      // alert(index)
      if (!this.isPreviousDate) {
        this.$store.dispatch('teetimes/getAllTags')
        this.tempShoutGunValue = index
        this.$store.commit('teetimes/setSelectedIndex', index)
        this.modalShowTee = !this.modalShowTee
      }
    },
    //----------Find If Player Exist At Slot
    findSlot(data, slotNumber) {
      let cartObj = ''
      if (data != '' && data.players != undefined && data.players != '') {
        cartObj = data.players.filter(function (elem) {
          if (elem.slot == slotNumber) return true
        })
      }

      return cartObj
    },
    //----------CHECK DATE---------------
    checkIfPreviousDate() {
      let date = new Date()
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const formattedDateString = `${year}-${month}-${day}`
      const selectedDate = this.selectedDate.date
      const date1 = new Date(formattedDateString)
      const date2 = new Date(selectedDate)
      if (date1 > date2) {
        this.isPreviousDate = true
      } else {
        this.isPreviousDate = false
      }
    },
    //----------Get TOdays Teetimes By default------------
    async todaysTeetimes() {
      this.selectedData.hole = this.selectedHole.hole
      this.selectedData.date = this.selectedDate.date
      await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.selectedDate)
      if (this.selectedHole.hole != '' && this.selectedDate.date != '') {
        await this.$store.dispatch('teetimes/filterTeetimesByHole', this.selectedData)
      } else if (this.selectedHole.hole != '' && this.selectedDate.date == '') {
        await this.$store.dispatch('teetimes/filterTeetimesByHole', this.selectedData)
      } else if (this.selectedHole.hole == '' && this.selectedDate.date != '') {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.selectedDate)
      } else if (this.selectedHole.hole == '' && this.selectedDate.date == '') {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.getTodaysDate)
      } else {
        await this.$store.dispatch('teetimes/fetchTeetimesByDate', this.getTodaysDate)
      }
    },

    //----------Get All Tags-------------------
    async allTags(id, time) {
      this.teeTimeIdForTags = id
      this.modalTeeTime = time
    },
    allShotgunTags(id) {
      this.shotgunIdForTags = id
    },
    //-----------Add Player --------------
    addPlayer(id) {

      if (this.getIfCourseUsingProviders == false && this.isPreviousDate == false) {
        this.teeTimeId = id
      } else {
        this.$vToastify.error('Cannot add player when using a provider')
      }
    },
    //-----------Add Player ShotunTime --------------
    addPlayerTime(id) {
      this.teeTimeId = id
    },
    //----------- DATA DIRECTORY -------------
    async saveDataDirectoryFields(teetimeId, value, key) {
      try {
        await this.$store.dispatch('teetimes/updateDataDirectoryFields', {
          teetimeId: teetimeId,
          field: { key, value },
        });

        if (this.shotgunByDate) {
          this.$store.commit('shotgun/updateDataDirectoryFields', {
            teetimeId: teetimeId,
            field: { key, value },
          });
        }

        // Show success toast message
        this.$vToastify.success("Data Directory Field updated successfully");
      } catch (error) {
        // Show error toast message
        this.$vToastify.error("Failed to update Data Directory Field");
      }
    },
    //-----------Remove Player-------------------
    async removePlayerTeetime(teeTimeId, playerId, slot) {
      this.removePlayerForm.playerId = playerId
      this.removePlayerForm.teetimeId = teeTimeId
      this.removePlayerForm.slot = slot
      await this.$store.dispatch('teetimes/removePlayer', this.removePlayerForm)
      this.todaysTeetimes()
    },
    //-----------Remove Player ShotgunTime-------------------
    async removePlayerShotgunTime(teeTimeId, playerId, slot) {
      this.removePlayerForm.playerId = playerId
      this.removePlayerForm.teetimeId = teeTimeId
      this.removePlayerForm.slot = slot
      this.$store.dispatch('teetimes/removePlayer', this.removePlayerForm)
      this.$store.commit('shotgun/removePlayerShotgunTime', { teeTimeId, playerId, slot })
    },
    // ---------Update Geofence Status-----------------
    updateGeofence(id, isIgnoreGeofence, index) {
      if (this.isPreviousDate) return

      this.$store.dispatch('teetimes/updateGeoFenceStatus', { id, isIgnoreGeofence: !isIgnoreGeofence })

      if (this.isShotgun) {
        this.$store.commit('shotgun/updateGeoFenceStatus', { index, isIgnoreGeofence: !isIgnoreGeofence })
      }
    },
    // ---------Update PlayerDataEntry Status-----------------
    updatePlayerDataEntry(id, playerDataEntryActive, index) {
      if (this.isPreviousDate) return

      this.$store.dispatch('teetimes/updatePlayerDataEntryStatus', { id, playerDataEntryActive: !playerDataEntryActive })

      if (this.isShotgun) {
        this.$store.commit('shotgun/updatePlayerDataEntryStatus', { index, playerDataEntryActive: !playerDataEntryActive })
      }
    },
    async showSelectedPlayer(data) {
      await this.displayedData.filter(function (item) {
        if (data.teetime_id == item.id) {
          return (item.players[data.slot] = data)
        }
      })
      this.$forceUpdate()
    },
    async showSelectedPlayerTime(data) {
      await this.shotgunByDate.filter(function (item) {
        if (data.teetime_id == item.id) {
          return (item.players[data.slot] = data)
        }
      })
      this.$forceUpdate()
    },
    selectedGunshotPlayer(data) {
      this.$store.commit('shotgun/selectedGunshotPlayer', { data, tempShoutGunValue: this.tempShoutGunValue })
    },
    hideDropdown() {
      this.$store.commit('shotgun/hideDropdown', this.tempShoutGunValue)
      this.$store.commit('teetimes/hideDropdown', this.teeTimeIdForTags)
    },
    closeDropDown() {
      if (this.teeTimeId != '') {
        this.teeTimeId = ''
      }
    },
    //---------CLEAR TAGS---------------------
    async clearTeetimeTags() {
      if (this.getSelectedHole.hole.name != 'Shotgun') {
        if (this.isShotgun) {
          this.$store.dispatch('shotgun/clearTeetimeTags', this.teeTimeIdForTags)
        } else {
          this.$store.dispatch('teetimes/clearTeetimeTags', this.teeTimeIdForTags)
        }
      } else {
        this.shotgunRowData[this.tempShoutGunValue].tags = []
      }
    },
    //----------Filter Player Slot------------------------
    filterPlayerSlot(data, slot) {
      if (data) {
        var obj = data.filter(function (elem) {
          if (elem.slot == slot) return elem
        })
        return obj
      }
      return false
    },
    showMobileMenu() { },
    filteredTags(tags) {
      return (tags || []).filter(tag => tag).slice(0, 4);
    },
  },

};
</script>

<style>
.orange-text {
  color: #ff9933;
  padding-right: 20px;
}

.switch .on {
  right: 10px;
}

.switch .off {
  left: 10px;
}

.green-text {
  color: #89bf40;
  padding-right: 20px;
}

.delete-shotgun>span {
  display: flex;
  align-items: center;
  color: var(--White, #FFF);
  text-align: center;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  justify-content: center;
}

.undo-shotgun>span {
  display: flex;
  align-items: center;
  color: var(--White, #FFF);
  text-align: center;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  justify-content: center;
}

.undo-shotgun>span>img {
  padding-right: 10px;
}

.delete-shotgun>span>img {
  padding-right: 10px;
}

.shotgun-hole {
  width: 40px;
  color: #888888;
  font-weight: 600;
  font-size: 13px;
}

.player-name-tooltip {
  margin-top: -30px;
  margin-left: 60px;
  visibility: hidden;
  min-width: 120px;
  background-color: #6d6d6d;
  color: #ffffff;
  text-align: center;
  border-radius: 3px;
  padding: 5px 5px;
  position: absolute;
  z-index: 9999;
  box-shadow: 1px 1px #6d6d6d;
}

.scroll-table {
  overflow-x: auto;
  height: 500px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s ease-in-out;
}

.td-color-list>tr:nth-child(even)>td>div>.instlye-12:hover {
  background: rgba(184, 184, 184, 0.3098) !important;
  transition: all 1s ease !important;
}

.td-color-list>tr:nth-child(even)>td>div>.switch-caddie:hover {
  background: rgba(184, 184, 184, 0.3098) !important;
  transition: all 1s ease !important;
}

.td-color-list>tr:nth-child(even)>td>.instlye-15:hover {
  background: rgba(184, 184, 184, 0.3098) !important;
  transition: all 1s ease !important;
}

.td-color-list>tr:nth-child(even)>th>.instlye-14:hover {
  background: rgba(184, 184, 184, 0.3098) !important;
  transition: all 1s ease !important;
}

.td-color-list>tr:nth-child(even)>th>.instlye-18:hover {
  background: rgba(184, 184, 184, 0.3098) !important;
  transition: all 1s ease !important;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0.1;
}

.scroll-table::-webkit-scrollbar {
  width: 4px !important;
}

.instlye-13 {
  width: 100px !important;
  border-radius: 15px !important;
}

.custom-select {
  background-color: #353535 !important;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 5px;
  font-size: 14px;
  font-weight: 400;
  width: 127px !important;
}

.custom-select:focus-visible {
  outline: -webkit-focus-ring-color auto 0px !important;
}

.custom-select-option {
  background-color: #353535 !important;
  width: 115px;
  font-size: 14px;
  padding: 7px;
  border: none;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  flex-direction: column;
}

.shout-add-action {
  display: flex;
  cursor: pointer;
  min-width: 180px !important;
  align-items: center;
  justify-content: center;
}

.add_b_group {
  color: #89bf40;
  text-align: center;
  font-family: 'Roboto';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
}

.remove_b_group {
  color: #ff9933;
}

.save-undo-shotgun {
  margin-top: 20px;
  display: flex;
  justify-content: end;
}

.clear-sheet {
  margin-top: 8px;
  color: #89bf40;
}

.delete-shotgun {
  border: none;
  height: 40px;
  width: 173px;
  background-color: #E93939;
  color: white;
}

.undo-shotgun {
  border: none;
  height: 40px;
  width: 184px;
  background-color: #6d6d6d;
  color: white;
}

.action-reload {
  display: flex;
  width: 15%;
  justify-content: center;
  align-items: center;
}

.action-space {
  border-right: 0.5px solid #4A4A4A;
  padding-right: 10px;
}

.table-scroll-wrap {
  background: #222222;
  border-color: #222222 !important;
  border-radius: 10px;
  padding: 10px !important;
}

.table thead th {
  position: sticky;
  top: 0;
  background: #222222;
  z-index: 1000;
  height: 55px !important;
}
</style>
<style scoped>
.instlye-16 .switch input:checked+.slider:before {
  -webkit-transform: translateX(20px);
  -ms-transform: translateX(20px);
  transform: translateX(20px);
}

.instlye-16 .switch input:checked+.slider>span {
  font-size: 10px;
}

.golf-genius-logo {
  max-width: 100px;
  width: 100%;
  height: auto;
}

.gg-block {
  width: 55px;
  display: flex;
  padding: 10px !important;
  justify-content: center;
}

@media (max-width: 1300px) {
  .golf-genius-logo {
    max-width: 80px;
    width: 35%;
  }

  .gg-block {
    width: 105px;
    display: flex;
    padding: 10px !important;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .golf-genius-logo {
    max-width: 60px;
    width: 40%;
  }

  .gg-block {
    width: 95px;
    display: flex;
    padding: 10px !important;
    justify-content: center;
  }
}

.gg-cell {
  border-left-width: 1px;
}

.switch .switch-button-tee {
  position: absolute;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.3s ease; 
  transform: translateX(0); 
  transform: scale(1) translateX(0);
}

/* Shotgun switch */
.switch .off-shotgun {
  left: 10px;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.switch .on-shotgun {
  right: 10px;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Player data teetime switch */
.switch .player-data-teetime-off {
  left: 10px;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.switch .player-data-teetime-on {
  right: 10px;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Shotgun player data switch */
.switch .on-shotgun-player-data {
  right: 0px;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.switch .off-shotgun-player-data {
  left: -3px;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@media screen and (min-device-width: 1853px) and (max-device-width: 3000px) { 
  .switch .off-shotgun-player-data {
  left: 0px !important;

}}
/* Add fade effect when switching */
.switch input:checked + .slider .switch-button-tee {
  transform: translateX(10px);
  transform: scale(0.95) translateX(10px);
}

.switch input:checked + .slider .switch-button-tee.on-shotgun,
.switch input:checked + .slider .switch-button-tee.player-data-teetime-on,
.switch input:checked + .slider .switch-button-tee.on-shotgun-player-data {
  opacity: 1;
  transform: translateX(0);
  transform: scale(1) translateX(0);
}

.switch .on-shotgun-player-data {
  right: 0px;
}


</style>
