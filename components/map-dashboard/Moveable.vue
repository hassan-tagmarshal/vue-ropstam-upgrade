<template>
  <div :id="id" class="table" @dragover.prevent @drop.prevent="drop">
    <slot />
  </div>
</template>
<script>
export default {
  props: ['id'],
  methods: {
    drop: (a) => {
      const site_id = a.dataTransfer.getData('site_id')
      const site = document.getElementById(site_id)
      site.style.display = 'block'
      a.target.appendChild(site)
    },
  },
}
</script>
