<template>
    <!-- <div v-if="loading" class="loading-page"> -->
      <div class="loader">
        Loading...
      </div>
    <!-- </div> -->
  </template>
  <script>
    export default {
      mounted(){
      },
      computed:{
        teeTimeByDateList(){      
          return this.$store.getters['teetimes/getTeeTimeByDateList']
        },
        getTodaysDate(){
          return this.$store.getters['teetimes/getTodaysDate']
        },
      },
      data:function (){
        return{
        }
      },
      methods: {
     
      },
    }
  </script>
  <style scoped >

  /* Dotted Circle */


  /* Circle */
/* 
  .loading-page {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 1000;
  padding: 1rem;
  text-align: center;
  font-size: 3rem;
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.loader,
.loader:after {
  border-radius: 50%;
  width: 6em;
  height: 6em;
}
.loader {
  color:#57A140;
  margin: 60px auto;
  font-size: 10px;
  position: absolute;
  top: 60%;
  left: 48%;  
  text-indent: -9999em;

  border-top: 0.9em solid  #57A140;
  border-right: 0.9em solid  #57A140;
  border-bottom: 0.9em solid  #57A140;
  border-left: 0.9em solid white;
  -webkit-transform: translateZ(0);
  -ms-transform: translateZ(0);
  transform: translateZ(0);
  -webkit-animation: load8 3.1s infinite linear;
  animation: load8 3.1s infinite linear;
}
@-webkit-keyframes load8 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
@keyframes load8 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}  */







/* Linear */

/* 
.loading-page {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 1000;
  padding: 0.2rem;
  text-align: center;
  font-size: 0.2rem;
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.loader, .loader:before, .loader:after {
  background: #57A140;
  -webkit-animation: load1 1s infinite ease-in-out;
  animation: load1 1s infinite ease-in-out;
  width: 1em;
  height: 2.5em;
}
.loader {
  color: #57A140;
  text-indent: -9999em;
  margin: 88px auto;
  font-size: 6px;
  -webkit-transform: translateZ(0);
  -ms-transform: translateZ(0);
  transform: translateZ(0);
  -webkit-animation-delay: -0.16s;
  animation-delay: -0.16s;
  position: absolute;
  top: 50%;
  left: 50%;
  
}
.loader:before, .loader:after {
  position: absolute;
  top: 0;
  content: '';
}
.loader:before {
  left: -1.5em;
  -webkit-animation-delay: -0.32s;
  animation-delay: -0.32s;
}
.loader:after {
  left: 0.5em;
}
@-webkit-keyframes load1 {
  0%,
  80%,
  100% {
    box-shadow: 0 0;
    height: 4em;
  }
  40% {
    box-shadow: 0 -2em;
    height: 5em;
  }
}
@keyframes load1 {
  0%,
  80%,
  100% {
    box-shadow: 0 0;
    height: 4em;
  }
  40% {
    box-shadow: 0 -2em;
    height: 5em;
  }
} */





/*   
    .loading-page {
      position: fixed;
      top: 0;
      right: 0;
      z-index: 1000;
      padding: 1rem;
      text-align: center;
      font-size: 3rem;
      font-family: sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .loading {
      display: inline-block;
      width: 1.5rem;
      height: 1.5rem;
      border: 4px solid rgba(9, 133, 81, 0.705);
      border-radius: 50%;
      border-top-color: #158876;
      animation: spin 0.7s ease-in-out infinite;
    }
    @keyframes spin {
      to {
        -webkit-transform: rotate(360deg);
      }
    } */


  </style>
  