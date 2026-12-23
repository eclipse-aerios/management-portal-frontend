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

// Aeros data products

const DATA_PRODUCTS = Object.freeze({
    DATA: {
        label: "Batch Data Products - Data files",
        value: "BATCH_FILE"
    },
    RELATIONAL: {
        label: "Batch Data Products - Relational Databases",
        value: "BATCH_RELATIONAL_DATABASE"
    },
    KAFKA: {
        label: "Streaming Data Products - Kafka Sources",
        value: "STREAMING_KAFKA"
    },
    MQTT: {
        label: "Streaming Data Products - MQTT Sources",
        value: "STREAMING_MQTT"
    }
})

export default DATA_PRODUCTS