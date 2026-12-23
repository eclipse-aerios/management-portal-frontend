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

const CUSTOM_EVENTS = Object.freeze({
    filter: {
        isEmpty: 'isEmpty', // Filter empty
        change: 'change', // Filter change
        result: 'result' // Filter result
    },
    accordion: {
        expand: 'expand', // Accordion expand
    },
    newDataProduct: {
        confirm: 'confirm', // Create a new data product
    },
    newUser: {
        confirm: 'confirm', // Create a new user
    }
})

export default CUSTOM_EVENTS