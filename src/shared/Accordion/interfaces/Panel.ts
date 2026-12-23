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

/**
 * Accordion Panel interface
 */

interface PanelAction {
    icon: string
    onClick?: any
}

export interface Panel {
    /**
     * Panel Header
     */
    header: string
    /**
     * (OP)Panel subtitle
     */
    subtitle?: string
    /**
     * Panel content
     */
    content: string
    /**
     * Panel Metadata
     */
    metadata: object[]
    /**
     * (OP) Panel actions
     */
    actions: PanelAction[]
    /**
     * (OP) Expanded flag
     */
    expanded?: boolean | number | boolean[]
    /**
     * Hidden content
     */
    hidden: string | string[] | object[]
}