<template>
  <div class="container">
    <h1 class="title is-3 has-text-left">My Public Keys</h1>
    <div class="content">
      <b-notification
        v-for="publicKey in publicKeys"
        :key="publicKey.key"
        :title="publicKey.title"
        :closable="false"
        :type="publicKey.status === 'active' ? 'is-default' : 'is-danger is-light'"
      >
        <span class="is-size-6 public-key">
          <em v-if="publicKey.status == 'revoked'">
            <s >
              {{ publicKey.key }}
            </s>
          </em>
          <em v-else>
            {{ publicKey.key }}
          </em>
        </span>
        <br>
        <span class="is-size-7 has-text-grey">
          Since: {{ publicKey.since }}
        </span>
      </b-notification>
    </div>
  </div>
</template>

<script setup>
import { BNotification } from 'buefy'
import { onMounted } from 'vue'

const publicKeys = [
  {
    "title": "RSA 4096",
    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAACAQCxWbdmKv5PYjZKubq3IrIDjaKElVea8CmicttcbAvdykscGRyrxN09JPFLiaZ93jziNO26/+ZCm1KFDi55zKFXoA06+AjyFAydOqIjEcIOMRBW5EBtIJ/zG/slK3M6cmOfLO/Jy0qW190Pklj8b0L4ZSHQNwqV4Mycu0kCBauiJUfzwA1FryGnRawXva2uIVfURwQfRUepaMsWexTu4BhByqkEDpkRrllFK8Zip8wc+Teoe07wldvj1769hoeQf00x41Y84v6Zi+/e3CCEPVc9LfDh2mMJZsFiiU9AcMSv/PZc9AUG4pOIs2jUQ1SrQDP+T4JCz4C1kyou7naI0YEAeCdRjIxKeZ7c1/+vo1YV2l+a9rcXE61MxmzMWpIB7YacI0R+OLn0kyV/OVnbphbQ6xY/EZGapNSlhuhbcViaMQVpTeGfrMASmONvhYgxkIqKa0WDa9C2dbSPkBwAMrEn/M3O26s5VuulMa9yb8Qk5bKo8yQGaSAEzjn8wPLRGODqMESfTZGu7gSLichsN7zjeq6S1vMoDsLjLiJptbfvgFSMXXZlrK+Sr919CtmqDR8SKpqtlP5VQvLaXCLiYTaujmn+33dfxQbC7T4jLlz9p3ylG0zcZ7PiSLn6AwdgMXOUcvdZHcG0CamCtRvB/D5O6oTU8dp4nibxYqWuTyxiLQ==",
    "since": "Jan 2, 2027",
    "status": "active",
  },
  {
    "title": "Ed25519",
    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDaNAt5lmfKeJiHy8pGUH+7SPRUWQ1oqLngByaFbSF2l",
    "since": "Mar 26, 2024",
    "status": "revoked",
  },
]

onMounted(() => {
  document.title = "My Public Keys | nnsnodnb's Profile"
})
</script>

<style scoped>
.container {
  padding: 2rem;
}

.public-key {
  overflow-wrap: anywhere;
}
</style>
