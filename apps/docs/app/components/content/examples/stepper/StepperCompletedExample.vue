<script setup lang="ts">
import MtStepper from "@shopwell-ag/meteor-component-library/MtStepper";

const steps = [
  { label: "Account" },
  { label: "Shipping", completed: true },
  { label: "Payment" },
  { label: "Review" },
];
</script>

<template>
  <mt-stepper :steps="steps" :current-step="1" />
</template>
