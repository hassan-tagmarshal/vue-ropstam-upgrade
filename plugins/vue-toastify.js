import Vue from "vue";
import VueToastify from "vue-toastify";
import '@/assests/css/vue-toaster.css'

Vue.use(VueToastify,{
    position: "top-right",
    timeout: 5000,
    closeOnClick: true,
    pauseOnFocusLoss: true,
    pauseOnHover: true,
    draggable: true,
    draggablePercent: 0.6,
    icon: true,
    rtl: false
});