<script setup lang="ts">
import { MtBrand } from "@shopwell-ag/meteor-component-library";
</script>

<template>
  <div>
    <div
      style="
        padding: var(--scale-size-16);
        background-color: var(--color-elevation-surface-default);
      "
    >
      <mt-brand
        title="Shopwell Payments"
        variant="payments"
        appearance="dark"
      />
    </div>

    <!-- The light appearance is made for dark backgrounds, shown here with the dark theme. -->
    <div
      data-theme="dark"
      style="
        padding: var(--scale-size-16);
        background-color: var(--color-elevation-surface-default);
      "
    >
      <mt-brand
        title="Shopwell Payments"
        variant="payments"
        appearance="light"
      />
    </div>
  </div>
</template>
