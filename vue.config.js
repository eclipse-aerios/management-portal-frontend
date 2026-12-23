/**
 * Copyright (c) 2024 Contributors to the Eclipse Foundation
 *
 * See the NOTICE file(s) distributed with this work for additional
 * information regarding copyright ownership.
 *
 * This program and the accompanying materials are made available under
 * the terms of the Apache License, Version 2.0, which is available at
 * https://www.apache.org/licenses/LICENSE-2.0
 *
 * SPDX-License-Identifier: Apache-2.0
 */

const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  pluginOptions: {
    vueTs: {
      checkSyntax: false  // Disable TypeScript checking in development
    }
  },
  productionSourceMap: false,
  chainWebpack: config => {
    // Disable TypeScript type checking
    config.plugins.delete('fork-ts-checker')
  },
  css: {
    loaderOptions: {
      scss: {
        additionalData: `@import "~@/src/sass/main.scss"`
      }
    }
  },
  devServer: {
		proxy: {
      '^/portal-backend': {
        target: 'http://localhost:8080/'
      },
      '^/notifications': {
        target: 'http://localhost:8082/',
        ws: true
      }
    }
	}
})
