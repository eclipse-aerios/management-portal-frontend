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

import Keycloak from "keycloak-js";

const response = await fetch('/keycloak.json');
const config = await response.json();

const keycloak = new Keycloak({
    url: config["auth-server-url"],
    realm: config.realm,
    clientId: config.resource
});


interface CbOneParam<T1 = void, T2 = void> {
    (param1: T1): T2;
}

/**
 * Keycloak instance initialization
 *
 * @param onAuthenticatedCB
 */

const Login = (onAuthenticatedCB: CbOneParam) => {
    keycloak
        .init({onLoad: "login-required", responseMode: config.responseMode, checkLoginIframe: false, pkceMethod: config.pkceMethod})
        .then(function (authenticated) {
            authenticated ? onAuthenticatedCB() : alert("non authenticated user");
            if (authenticated) {
                localStorage.setItem("token", <string>keycloak.token)
            }
            // return authenticated
        })
        .catch((e) => {
            console.dir(e);
            console.log(e)
        });
};


const Logout = () => {
    return keycloak.logout()
}

const UpdateToken = () => {
    return keycloak.updateToken(30)
}

const RefreshToken = () => {
    return keycloak.onTokenExpired = () => {
        keycloak.updateToken(30)
            .then(() => {
                localStorage.setItem("token", <string>keycloak.token)
            })
            .catch((err) => {
                console.error(err)
            })
    }
}

const getToken = () => {
    return keycloak.token
}

const getUser = () => {
    return keycloak.tokenParsed
}



const KeycloakService = {
    CallLogin: Login,
    CallLogout: Logout,
    User: getUser,
    Token: getToken,
    UpdateToken,
    RefreshToken
}

export default KeycloakService