<template>
  <div :id="id" class="site" :draggable="draggable" @dragstart="dragStart" @dragover.stop>
    <slot />
  </div>
</template>
<script>
export default {
  props: ['id', 'draggable'],
  methods: {
    dragStart: (a) => {
      const target = a.target
      a.dataTransfer.setData('site_id', target.id)
      setTimeout(() => {
        target.style.display = 'none'
      }, 0)
    },
  },
}
</script>
