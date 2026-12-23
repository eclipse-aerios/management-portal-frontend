<!--
 Copyright (c) 2024 Contributors to the Eclipse Foundation

 See the NOTICE file(s) distributed with this work for additional
 information regarding copyright ownership.

 This program and the accompanying materials are made available under
 the terms of the Apache License, Version 2.0, which is available at
 https://www.apache.org/licenses/LICENSE-2.0

 SPDX-License-Identifier: Apache-2.0
-->

<template>
  <div style="display: grid; height: 100vh; width: 100%">
    <h2>{{ $t('wip.workInProgress') }} <font-awesome-icon :icon="['fa', 'screwdriver-wrench']" /></h2>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";

export default defineComponent({
  name: "WIPComponent"
})
</script>

<style scoped>

h2 {
  align-self: center;
  justify-self: center;
}

</style>