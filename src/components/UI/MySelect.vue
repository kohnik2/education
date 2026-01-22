<script setup>
import {computed} from "vue";

defineOptions(
    {
      name: 'my-select'
    }
)

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const selectedValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})
</script>

<template>

  <select v-model="selectedValue">
    <option disabled value="">Выберите из списка</option>
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.name }}</option>/
  </select>
</template>

<style scoped>

</style>
