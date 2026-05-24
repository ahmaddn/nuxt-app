<template>
  <h1 class="text-4xl font-black">Hello World!</h1>
  <NuxtLink to="/about">About</NuxtLink>
  {{ counter }}
  <button @click="counter++" class="bg-blue-500 text-white px-4 py-2 rounded">
    Click
  </button>
  <p v-if="pending">Loading...</p>

  <ul v-else class="list-disc list-inside p-4">
    <li v-for="fruit in data?.fruits" :key="fruit.id" class="text-lg">
      {{ fruit.name }}
    </li>
  </ul>
</template>

<script lang="ts" setup>
const counter = useState<number>("counter", () => 0);

const { data, pending, error } = useFetch("/api/hello", { server: false });

useHead({
  title: "My Awesome Nuxt App",
});
</script>
