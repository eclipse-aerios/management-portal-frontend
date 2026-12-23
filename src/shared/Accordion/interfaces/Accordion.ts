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

import {Panel} from "@/shared/Accordion/interfaces/Panel";

/**
 * Accordion interface
 */
export interface Accordion {
    /**
     * Content of the accordion
     */
    panels: Panel[]
    /**
     * (OPTIONAL) Accordion card style
     */
    style?: object
    /**
     * (OPTIONAL)
     */
    autoCollapse?: boolean
}