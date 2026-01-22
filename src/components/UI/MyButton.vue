<script setup>
defineOptions({
  name: 'my-button'
})
</script>

<template>
<button class="btn">
 <slot></slot>
</button>
</template>

<style scoped>
.btn {
  border: 1px solid teal;
  color: teal;
  background: none;
  padding: 10px 15px;
  cursor: pointer;
  transition: 0.2s;
}
.btn:hover {
  background-color: rgba(0, 128, 128, 0.4);
}
</style>
