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

import {Column} from "@/shared/DataTable/interfaces/Column";
import {TableConfig} from "@/shared/DataTable/interfaces/TableConfig";

/** Data interface for the table **/
export interface Data {
    /**
     * sortKey: Key for sort function
     * TODO: to be implemented
     */
    sortKey: string;
    /**s
     * columns: Columns of the table
     */
    tableConfig?: TableConfig
    columns: Array<Column>;
    rows: Array<any>;
}