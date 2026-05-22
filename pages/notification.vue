<template>
<div>
    <h5 class="text-white">Notifications</h5>
    <button @click="showToast">Show Toast</button>
</div>
</template>

<script>
export default {
    name: "notification",
    created() {
        this.showToast();
    },
    methods: {
        showToast() {
            console.log("Showing...")
            this.$toast.success({ title: "Game Started",message: "Your game is now in progress."})
            this.$toast.error({
                title: "Server Error",
                message: "Something went wrong"
            })
        }
    }
}
</script>

<style scoped>
</style>
