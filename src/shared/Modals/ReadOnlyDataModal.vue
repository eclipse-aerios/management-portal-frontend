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
  <h3>
    {{ data.header }}
  </h3>
  <div class="items">
    <ul class="item-list">
      <li v-for="item in data.data" :key="item"><p>{{item}}</p></li>
    </ul>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";

export default defineComponent({
  name: "ReadOnlyDataModal",
  props: ['data']
})
</script>

<style scoped>

h3 {
  max-width: 90%;
  justify-self: center;
}


.item-list {
  list-style: none;
  text-align: left;
  padding-left: 0;
}

</style>