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

interface FilterOption {
    key: string
    value: string
}

export interface Filter {
    key: keyof object
    value?: any
    label: string
    type: string // 'text', 'select', 'date', 'range'
    caseSensitive?: boolean // 'text' type support case sensitive
    /**
     * (OP) In case of a select filter, supply an array of fields
     */
    options?: FilterOption[]
    /**
     * (OP) Apply a custom condition to the filter ((x, y) => x === y.field)
     */
    customCondition?: boolean
}