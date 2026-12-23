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

interface TableColumnsWidths {
    /**
     * Array of width value for the table columns
     * if no value are provided, there will be applied an 'auto' width
     */
    columnWidth: Array<string>
}

interface Pagination {
    items?: number;
    pages?: number;
}

export interface TableConfig {
    tableStyle?: any;
    // Deprecated: Columns widths moved inside each column definition
    style?: TableColumnsWidths;
    pagination?: Pagination;
    sized?: boolean;
    // Prototype: Table with this parameter will have a transition on pagination change
    animated?: boolean;
}