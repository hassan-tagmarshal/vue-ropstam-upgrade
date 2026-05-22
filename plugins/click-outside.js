import Vue from 'vue'

Vue.directive('click-outside', {
  bind: function (el, binding, vnode) {
    el.clickOutsideEvent = function (event) {
      // Check if click was outside the element and its children
      if (!(el == event.target || el.contains(event.target))) {
        // Call the method provided in the directive value
        if (typeof binding.value === 'function') {
          binding.value(event)
        } else {
          // Fallback for your existing teeTimeId logic
          if (vnode.context.teeTimeId != '') {
            vnode.context.teeTimeId = ''
          }
        }
      }
    }
    document.body.addEventListener('click', el.clickOutsideEvent)
  },
  unbind: function (el) {
    document.body.removeEventListener('click', el.clickOutsideEvent)
  },
})