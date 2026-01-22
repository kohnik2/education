<script setup>

defineOptions({
  name:'my-input'
})

defineProps({
  modelValue: [String, Number],
})

const emit = defineEmits(["update:modelValue"])

function updateInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
<input :value="modelValue" @input="updateInput" class="input" type="text">
</template>

<style scoped>
.input {
  width: 100%;
  border: 1px solid teal;
  padding: 10px 15px;
  margin-top: 10px;
}
</style>
