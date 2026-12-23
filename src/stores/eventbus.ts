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

import mitt from "mitt";
import {Emitter, EventType} from "mitt";
import {defineStore} from "pinia";

/**
 * This eventbus provide a global store who delivers events among all
 * the application context
 *
 * Reference on 'mitt' library: https://github.com/developit/mitt
 */
export const useEventBus = defineStore('useEventBus', {
    state: (): Emitter<Record<EventType, unknown>> => mitt(),
})