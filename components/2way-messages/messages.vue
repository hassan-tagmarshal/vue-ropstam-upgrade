<template>
    <div class="messages-container">
        
        <template v-if="activetab=='individual'">
            <template v-if="selectedDevice==null">
                <div class="messages-overlay"></div>
                <div class="centered-div">
                    <img class="phone-img" src="@/assests/icons/phone.png">
                    <p class="modal-title">Select a Tag Number</p>
                    <p class="modal-description">Please select a Tag Number on the list to the left in order to send a 2Way message</p>
                </div>
            </template>
            <div class="container-title">
                <p class="title-text">Message History:</p>
                <div v-if="selectedDevice" class="device-tag"
                    :style="{ backgroundColor: selectedDevice.tag.color,
                    borderRadius: selectedDevice.tag.isCart ? '0' : '50% !important'}">
                    {{ selectedDevice.tag.tag}}
                </div>
                <div v-else class="device-tag">
                    NA
                </div>
            </div>
            <hr class="messages-line">
            <div class="messages-box" ref="messageBox">
                <template v-if="selectedDevice!=null" >
                <template v-for="message in messages">
                <div v-if="message.type=='outgoing'"  class="message-received">
                    <div class="timestamps-received">
                        <p class="message-date" v-if="message.date">{{ message.date }}</p>
                        <br>
                        <p class="message-time">{{ message.time }}</p>
                    </div>
                    <div class="message">
                        <p class="text-white">{{message.message}}</p>
                        <div v-if="message.status=='acknowledged'" class="message-acknowledged">
                            <img src="@/assests/icons/tick.png">
                        </div>
                        <div v-if="message.status=='delivered'" class="message-delivered"></div>
                    </div>
                </div>
                <div v-if="message.type=='incoming'" class="message-sent">
                    <div class="timestamps-sent">
                        <p class="message-date" v-if="message.date">{{ message.date }}</p>
                        <p class="message-time">{{ message.time }}</p>
                    </div>
                    <div class="sent-message">
                        <p class="text-white">{{message.message}}</p>
                    </div>
                </div>
                </template>
                </template>
            </div>
            <hr class="send-messages-line">
            <div class="container-title">
                <p class="send-title">Send New Message:</p>
            </div>
            <el-row :gutter="10" class="interaction-row">
                <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1" class="select-box">
                </el-col>
                <el-col :xs="22" :sm="22" :md="12" :lg="12" :xl="12" class="select-box">
                    <p class="selectbox-text">Select the <b>image</b> to be displayed on the 2Way Screen</p>
                    <div>
                        <el-select v-model="sendMessage.image" placeholder="" ref="role-input">
                            <template v-slot:prefix>
                                <img src="../../assests/icons/selectbox-icon.png" alt="Icon" class="selectbox-icon" />
                            </template>
                            <el-option v-for="item in options" :value="item.value">{{ item.text }}</el-option>
                        </el-select>
                    </div>
                </el-col>
                <el-col :xs="22" :sm="22" :md="12" :lg="12" :xl="12" class="sound-box">
                    <p class="selectbox-text mb-4">Select whether a <b>sound</b> is made on message delivery</p>
                    <div class="sound-switch">
                        <img src="@/assests/icons/sound.png" class="ms-2 me-1">
                        <p class="soundbox-text mt-3">Sound On</p>
                        <label class="switch">
                            <input id="checkbox" type="checkbox" :checked="sendMessage.sound" @change="sendMessage.sound= !sendMessage.sound"   />
                            <span class="slider round text-center sound-slider">
                                <span v-if="sendMessage.sound" class="switch-button-tee-on">On</span>
                                <span v-if="!sendMessage.sound" class="switch-button-tee-off">Off</span>
                            </span>
                        </label>
                        <!-- <el-switch v-model="sound" class="swith-dialog" active-text="On" inactive-text="Off" active-color="#89BF40" inactive-color="#4A4A4A"> </el-switch> -->
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="10" class="interaction-row">
                <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1" class="select-box">
                </el-col>
                <el-col :xs="22" :sm="22" :md="16" :lg="16" :xl="16" class="select-box">
                    <el-input
                        v-model="sendMessage.message"
                        class="fixed-height-input textarea_height"
                        :autosize="{ minRows: 3, maxRows: 3 }"
                        type="textarea"
                        placeholder="Start typing..."
                    />
                </el-col>
                <el-col :xs="22" :sm="22" :md="4" :lg="4" :xl="4" class="">
                    <button @click="createMessage" class="send-btn" v-bind:class="{ 'btn-active': sendMessage.message !== '' }">
                        <img v-if="sendMessage.message !== ''" src="@/assests/icons/mail.svg" class="active-btn-img">
                        <img v-else src="@/assests/icons/inactive-btn.png" class="inactive-btn-img">
                        <span>Send</span>
                    </button>
                </el-col>
                <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1" class=""></el-col>
            </el-row>
        </template>

        <template v-if="activetab=='broadcast'">
            <div class="container-title">
                <p class="title-text">Broadcast New Message To:</p>
            </div>
            <hr class="messages-line">
            <div class="messages-box tags-section">


                <el-row :gutter="10" class="" style="margin-left:1px;">
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="tags-header-content">
                    <div class="grid-content bg-purple interaction-heading ms-2">
                    <div class="d-flex interact-tab tabs" style="background: #3F3E3E;">
                        <el-button class="interaction-tab-btn" style="background: #6D6D6D;" @click="activeTags = 'carts'" :class="[activeTags === 'carts' ? 'active-table' : '']">Carts</el-button>
                        <el-button class="interaction-tab-btn" style="background: #6D6D6D;" @click="activeTags = 'walkers'" :class="[activeTags === 'walkers' ? 'active-table' : '']">Walkers</el-button>
                    </div>
                    </div>
                    <div>
                        <label>Select All</label>
                        <input v-model="isSelectAll" @change="selectAll" type="checkbox" class="custom-checkbox row-checkbox">
                    </div>
                </el-col>
                </el-row>

                <el-row class="tags-container ms-1">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                        <p class="tags-title">Tag number:</p>
                    </el-col>
                    <el-col :xs="0" :sm="0" :md="2" :lg="2" :xl="2">
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">

                    <div v-if="activeTags === 'carts'" class="tabcontent">
                        <!-- Cart Select  Start -->
                            <div class="d-flex justify-content-center text-white flex-wrap" style="margin-left:6px;" >
                                <template v-for="item in allTags">
                                    <template v-if="item.tag && item.tag.isCart">
                                        <div @click="selectDevice(item)" :class="{'selected-cart': isSelected(item.id) }" class="cart">
                                            <h2>{{ item.tag.tag }}</h2>
                                        </div>
                                    </template>
                                </template>
                            </div>
                    </div>
                    <div v-if="activeTags === 'walkers'" class="tabcontent">
                        <!-- Walker Select  Start -->
                            <div class="d-flex justify-content-center text-white flex-wrap" style="margin-left:6px;" >
                                <template v-for="item in allTags">
                                    <template v-if="item.tag && !item.tag.isCart">
                                    <div  @click="selectDevice(item)" :class="{'selected-walker': isSelected(item.id) }" class="walker">
                                        <h2>{{ item.tag.tag }}</h2>
                                    </div>
                                    </template>
                                </template>
                            </div>
                    </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                        <span @click="clearAll" class="clear-btn">Clear</span>
                    </el-col>
                </el-row>
                

            </div>
            <hr class="send-messages-line">
            <div class="container-title">
                <p class="send-title">Send New Message:</p>
            </div>
            <el-row :gutter="10" class="interaction-row">
                <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1" class="select-box">
                </el-col>
                <el-col :xs="22" :sm="22" :md="12" :lg="12" :xl="12" class="select-box">
                    <p class="selectbox-text">Select the <b>image</b> to be displayed on the 2Way Screen</p>
                    <div>
                    <el-select v-model="sendMessage.image" placeholder="" class="mt-1" ref="role-input">
                        <template v-slot:prefix>
                            <img src="../../assests/icons/selectbox-icon.png" alt="Icon" class="selectbox-icon" />
                        </template>
                        <el-option v-for="item in options" :value="item.value">{{ item.text }}</el-option>
                    </el-select>
                        <!-- <b-form-select v-model="selected" :options="options" class="select-area"></b-form-select> -->
                    </div>
                </el-col>
                <el-col :xs="22" :sm="22" :md="12" :lg="12" :xl="12" class="sound-box">
                    <p class="selectbox-text mb-4">Select whether a <b>sound</b> is made on message delivery</p>
                    <div class="sound-switch">
                        <img src="@/assests/icons/sound.png" class="ms-2 me-1 mb-1">
                        <span class="soundbox-text">Sound On</span>
                        <label class="switch">
                            <input id="checkbox" :checked="sendMessage.sound" @change="sendMessage.sound= !sendMessage.sound" type="checkbox"  />
                            <span class="slider round text-center sound-slider">
                                <span v-if="sendMessage.sound" class="switch-button-tee-on">On</span>
                                <span v-if="!sendMessage.sound" class="switch-button-tee-off">Off</span>
                            </span>
                        </label>
                        <!-- <el-switch v-model="sound" class="swith-dialog" active-text="On" inactive-text="Off" active-color="#89BF40" inactive-color="#4A4A4A"> </el-switch> -->
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="10" class="interaction-row">
                <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1" class="select-box">
                </el-col>
                <el-col :xs="22" :sm="22" :md="16" :lg="16" :xl="16" class="select-box">
                    <el-input
                        v-model="sendMessage.message"
                        class="fixed-height-input textarea_height"
                        :autosize="{ minRows: 3, maxRows: 3 }"
                        type="textarea"
                        placeholder="Start typing..."
                    />
                </el-col>
                <el-col :xs="22" :sm="22" :md="4" :lg="4" :xl="4" class="">
                    <button @click="createMessage()" class="send-btn" v-bind:class="{ 'btn-active': sendMessage.message !== '' }">
                        <img v-if="sendMessage.message !== ''" src="@/assests/icons/mail.svg" class="active-btn-img">
                        <img v-else src="@/assests/icons/inactive-btn.png" class="inactive-btn-img">
                        Send
                    </button>
                </el-col>
                <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1" class=""></el-col>
            </el-row>
        </template>
    </div>
</template>

<script>
import '@/assests/css/2way-messages.css';
import { cloneDeep } from 'lodash-es'
import {  mapMutations, mapGetters } from 'vuex'

export default {
    watch:{
        selectedDevice:{
            immediate: true ,
            handler(newVal,oldVal){
                if(newVal){
                    if (this.pollingInterval) {
                        clearInterval(this.pollingInterval);
                        this.pollingInterval = null;
                    }
                    this.startPolling();
                    this.$nextTick(() => {
                        const messageBox = this.$refs.messageBox;
                        if (messageBox) {
                            messageBox.scrollTop = messageBox.scrollHeight;
                        }
                    });
                }
            }
        },
        activetab:{
            immediate: true ,
            async handler(newVal,oldVal){
                if(newVal=='broadcast'){
                   await this.getAllTags();
                }
            }
        },
        getisAllSelected:{
            handler(newVal,oldVal){
                if(newVal==true){
                    this.isSelectAll=true;
                    this.selectAll()
                }else{
                    this.isSelectAll=false;
                    this.selectAll() 
                }
            }
        },
        getSelectedTags:{
            handler(newVal,oldVal){
                this.deviceSelectedFromTable(newVal,oldVal)
            }
        },
    },
    props:['selectedDevice','activetab','allSelected'],
    computed:{
        ...mapGetters('twowaymessages', ['getisAllSelected','getSelectedTags']),
    },
    data() {
      return {
        pollingInterval: null,
        pollingDelay: 30000, // Delay in milliseconds (30 seconds)
        allTags:'',
        messages:[],
        isSelectAll:false,
        activeTags:'carts',
        selectedTags:[],
        selectedCarts:[],
        selectedWalkers:[],
        activedevicestab:2,
        broadcast:false,
        selectedDevice:false,
        sendMessage:{
            message:'',
            image:'General Message',
            sound:true,
            devices:[]
        },
        sound:true,
        options: [
        //   { value: null, text: 'Select' },
          { value: 'Pace Warning', text: 'Pace Warning' },
          { value: 'Weather Alert', text: 'Weather Alert' },
          { value: 'Safety Alert', text: 'Safety Alert' },
          { value: 'General Message', text: 'General Message', selected: true }
        ]
      }
    },
    beforeDestroy(){
        this.stopPolling();
    },
    methods:{
        ...mapMutations('twowaymessages', ['commitIsAllSelected','commitSelectedTags']),

                // Update the Message Chat and Polling
        startPolling() {
            this.getDeviceMessages(); // Fetch data immediately
            this.pollingInterval = setInterval(this.getDeviceMessages, this.pollingDelay);
        },
        stopPolling() {
            if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
        }
        },
        //------------------MESSAGES---------------
        async getDeviceMessages(){
            if (!this.selectedDevice || !this.selectedDevice.id) {
                return;
            }
            
            const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/messaging/devices/`+this.selectedDevice.id+'/messages';
            
            try {
                const response = await this.$axios.$get(url);
                this.messages = response.data;
            } catch (error) {
                if (error.response && error.response.status === 404) {
                    this.messages = [];
                }
            }
            const messageBox = this.$refs.messageBox;
            if (messageBox)
            {
                this.$nextTick(() => {
                    messageBox.scrollTop = messageBox.scrollHeight;
                });
            }
        },

        //------------------SEND MESSAGE---------------
        async createMessage(){
            if (this.sendMessage.message == '') return;
            if(this.activetab=='individual' && this.selectedDevice){
                this.sendMessage.devices = [this.selectedDevice.id];
            }else if(this.activetab=='broadcast'){
                await this.braodcastMessage()
                return;
            }
            const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/messaging`;
            try{
            const response = await this.$axios.$post(url,this.sendMessage);
            this.$vToastify.success('2Way Message Sent')
            this.sendMessage.message=''
            this.getDeviceMessages();
            }catch(error){

            }
        },

        //-----------------BROADCAST MESSAGE---------------
        async braodcastMessage(){
            if(this.getSelectedTags.length>0){
                this.getSelectedTags.filter((item)=>{
                    this.sendMessage.devices.push(item.id)
                })
            }else{
                this.allTags.filter((item)=>{
                    this.sendMessage.devices.push(item.id)
                })
            }
            const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/messaging`;
            try{
            const response = await this.$axios.$post(url,this.sendMessage);
            this.$vToastify.success('2Way Message Sent')
            this.sendMessage.message=''
            this.sendMessage.devices= []
            this.$emit('RedirectToIndividual')

            }catch(error){

            }
        },

        //----------------CLEAR SELECTED DEVICES---------------
        clearAll(){
            this.selectedTags=[];
            this.isSelectAll=false;
            this.selectAll();
            this.$emit('clearAll')
        },
        
        //----------------SELECT ALL DEVICES---------------
       async selectAll(){
            if (!this.allTags) return;
            if(this.isSelectAll){
                this.selectedTags = cloneDeep(this.allTags);
                await this.commitIsAllSelected(true)
            }else{
                this.selectedTags=[];
                await this.commitIsAllSelected(false)
            }
        },

        //----------------GET ALL TAGS---------------
        async getAllTags(){
            this.selectedTags=[];
            this.isSelectAll=false;
            const urldevices = `${this.$auth.$storage.getLocalStorage('baseUrl')}/messaging/devices`;
            try{
            const response = await this.$axios.$get(urldevices, {sort: 'tag+asc' });
            this.allTags=response
            }catch(error){
                this.$vToastify.error('Error fetching devices')
            }
        },

        //---------------SELECTED DEVICES FROM TABLE------------
        deviceSelectedFromTable(newVal,oldVal){
            this.selectedTags = this.selectedTags.filter(selectedItem => {
                return newVal.some(newItem => newItem.id === selectedItem.id);
            });
            // Add items from newVal that are not already in selectedTags
            newVal.forEach(newItem => {
                if (!this.selectedTags.some(selectedItem => selectedItem.id === newItem.id)) {
                    this.selectedTags.push(newItem);
                }
            });
        },

        //---------------CHECK IF DEVICE SELECTED------------
        isSelected(itemId) {
            return this.selectedTags.some(item => item.id === itemId);
        },

        //--------------SELECT/UNSELECT DEVICE-------------
        selectDevice(device){
            const index = this.selectedTags.findIndex(item => item.id===device.id);
            if (index === -1) {
                this.selectedTags.push(device);
            } else {
                this.selectedTags.splice(index, 1);
            }
            this.commitSelectedTags(cloneDeep(this.selectedTags))
        }
    }
}
</script>
<style scoped>
::v-deep .el-select__caret{
    margin-top: 5px !important;
}
.selectbox-icon{
    margin-top: 16px;
}
::v-deep .el-textarea__inner{
    min-height:90px !important;
    height:90px !important;
}
.sound-switch {
    background-color: #3F3E3E;
    height: 34px !important;
    margin-bottom: 8px !important;
}
@media (min-width: 1400px) and (max-width: 2175px) {
    ::v-deep .el-textarea__inner{
        min-height:120px !important;
        height:120px !important;
    }
    .send-btn{
        width:7rem;
        padding:0.7rem;
    }
    .send-btn img{
        margin-bottom: 5px;
    }
}
@media (min-width: 992px) and (max-width: 1175px) {
    .sound-switch {
        width: 95% !important;
        font-size: 10px;
    }
    .custom-select{
        width: 95% !important;
    }
    .sound-slider{
        margin-left:5px;
    }
    .send-btn{
        width:4.5rem;
    }
    ::v-deep .el-input__inner{
    height: 34px;
    width:8.5rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
}
@media (min-width: 1861px) and (max-width: 1980px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:16.5rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 16rem !important;
    }
    .sound-slider{
        margin-left:7rem;
    }
}
@media (min-width: 1746px) and (max-width: 1860px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:15.5rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 15rem !important;
    }
    .sound-slider{
        margin-left:5.5rem;
    }
}
@media (min-width: 1655px) and (max-width: 1745px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:14rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 14rem !important;
    }
    .sound-slider{
        margin-left:4.5rem;
    }
}
@media (min-width: 1540px) and (max-width: 1654px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:13rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 13rem !important;
    }
    .sound-slider{
        margin-left:4rem;
    }
}
@media (min-width: 1440px) and (max-width: 1539px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:12.2rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 12.2rem !important;
    }
    .sound-slider{
        margin-left:4rem;
    }
}
@media (min-width: 1340px) and (max-width: 1439px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:11.4rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 11.4rem !important;
    }
    .sound-slider{
        margin-left:3rem;
    }
}
@media (min-width: 1240px) and (max-width: 1339px) {
    ::v-deep .el-input__inner{
    height: 34px;
    width:10.4rem !important;
    margin-top: 10px;
    background-color: #3F3E3E !important;
    } 
    .sound-switch {
        width: 10.4rem !important;
    }
    .sound-slider{
        margin-left:2rem;
    }
}
::v-deep .el-input__inner{
    height: 34px;
    width:10rem;
    margin-top: 10px;
    background-color: #3F3E3E !important;
}
.select-area{
    color:white !important; 
}
.selected-cart, .selected-walker{
    background-color: #89BF40 !important;
}
.custom-checkbox {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 19px;
  height: 19px;
  background-color: transparent;
  border: 2px solid #4A4A4A;
  border-radius: 5px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  position: relative;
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

.tags-header-content label{
    color: white;
    font-size: 12px;
    margin-right: 4px;
}
.tags-header-content{
    display: flex;
    justify-content: space-between;
    padding-right: 20px !important;
}
.tags-title{
    color: white;
    font-size: 12px;
    margin-bottom: 2px;
}
.tags-section{
    overflow-x: hidden !important;
}
.tags-container{
    height: 50vh;
    padding: 10px;
}
.tabcontent{
    /* min-height: 49vh; */
    padding-top:10px;
    padding-bottom:10px;
    padding-right: 4px;
    background-color: #3F3E3E !important;
    border-radius: 5px;
}
.clear-btn{
    font-size: 14px;
    color: #89BF40;
    margin-top: 5px;
    float: right;
    cursor: pointer;
}
.cart{
  background: #6d6d6d;
  padding: 3px 0px 0px 0px;
  text-align: center;
  width: 40px;
  height: 40px;
  border: 1px solid;
  margin: 3px;
  font-family: "Barlow Condensed" !important;
  cursor: pointer;
}
.cart h2 {
  font-size:1.6rem;
  font-weight: 500 !important;
}
.walker h2 {
  font-size:1.6rem;
  font-weight: 500 !important;
}

.walker {
  background: #6d6d6d;
  padding: 3px 0px 0px 0px;
  text-align: center;
  width: 40px;
  height: 40px;
  border: 1px solid;
  margin: 3px;
  border-radius: 100%;
  cursor: pointer;
  font-family: "Barlow Condensed" !important;
}

::v-deep .el-textarea__inner{
    resize: none !important;
    background: #3F3E3E;
    color: white;
    border: none;
    border-radius: 9px !important;
    font-size: 13px;
}
::v-deep .el-textarea__inner:focus{
    border:1px solid #89bf40;
}
.custom-select{
    width: 10rem !important;
    height: 34px !important;
    background-color: #353535 !important;
    font-size: 11px !important;
}
.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.sound-slider{
    margin-top: 13.5px;
}
.switch {
  position: relative;
  display: inline-block;
  width: 30px;
  right: 0px;
  height: 20px;
  color: #ffff;
  margin-left: 0px !important;
  margin-bottom: 28px;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on,
.switch-button-tee-off {
  position: relative !important;
  font-size: 10px !important;
  font-style: normal !important;
  font-weight: 400 !important;
  padding: 3px !important;
}

.switch-button-tee-on {
 margin-left: -13px !important;
}
.switch-button-tee-off {
 margin-right: -13px !important;
}


.switch input:checked + .slider {
  background-color: #89bf40;
}

.switch input:checked + .slider:before {
  -webkit-transform: translateX(23px) !important;
  -ms-transform: translateX(23px) !important;
  transform: translateX(23px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 16px;
  width: 16px;
  left: -3.5px;
  bottom: 0.3px;
  background-color: #fff;
  transition: 0.4s;
  margin-bottom: 2px;
}

.switch .slider.round {
  border-radius: 34px;
  width: 35px !important;
  height: 20px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

</style>
  