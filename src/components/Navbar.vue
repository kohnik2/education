<script setup>

</script>

<template>
<div class="navbar">
  <router-link to="/">
    <div>Vue 3</div>
  </router-link>
  <div class="navbar__btns">
    <router-link to="/posts">
      <my-button>Посты</my-button>
    </router-link>

    <router-link to="/about">
      <my-button>О сайте</my-button>
    </router-link>
  </div>
</div>
</template>

<style scoped>

.navbar {
  height: 50px;
  background-color: lightblue;
  box-shadow: 2px 2px 4px gray;
  display: flex;
  align-items: center;
  padding: 4px 10px;
  gap: 4px;
}

.navbar__btns {
  display: flex;
  gap: 4px;
  margin-left: auto;
}
</style>
