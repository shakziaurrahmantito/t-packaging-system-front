<template>
	<div>
		<button @click="printDownload">Print Download</button>
		<Download v-show="true" ref="DownloadComp"/>
	</div>
</template>

<script>
  import Download from './DownloadPage'
  export default {
    components: {
      Download,
    },
    methods: {

      printDownload () {

		// console.log(this.$refs.DownloadComp.$el.innerHTML);
		// console.log(this.$refs.DownloadComp.$el);

        let w = window;
        // let w = window.open();
        w.document.write(this.$refs.DownloadComp.$el.innerHTML);
        w.document.close()
        w.print()


      }

    },
  }
</script>

<style lang="css" scoped>
</style>