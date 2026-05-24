<template>
  <h1>About Us</h1>
  {{ counter }}
</template>
<script lang="ts" setup>
const counter = useState<number>("counter", () => 0);
</script>
