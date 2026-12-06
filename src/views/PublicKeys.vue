<template>
  <div class="container">
    <h1 class="title is-3 has-text-left">My Public Keys</h1>
    <div class="content">
      <b-notification
        title="Ed25519"
        :closable="false"
        type="is-default"
      >
        <span class="is-size-6">
          <em>ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDaNAt5lmfKeJiHy8pGUH+7SPRUWQ1oqLngByaFbSF2l</em>
        </span>
        <br>
        <span class="is-size-7 has-text-grey">
          Since: Mar 26, 2024
        </span>
      </b-notification>
    </div>
  </div>
</template>

<script setup>
import { BNotification } from 'buefy'
import { onMounted } from 'vue'

onMounted(() => {
  document.title = "My Public Keys | nnsnodnb's Profile"
})
</script>

<style scoped>
.container {
  padding: 2rem;
}
</style>
