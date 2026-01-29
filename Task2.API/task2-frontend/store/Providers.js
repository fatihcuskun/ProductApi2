"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Providers = Providers;
var React = require("react");
var react_redux_1 = require("react-redux");
var store_1 = require("./store");
function Providers(_a) {
    var children = _a.children;
    return (React.createElement(react_redux_1.Provider, { store: store_1.store }, children));
}
//# sourceMappingURL=Providers.js.map