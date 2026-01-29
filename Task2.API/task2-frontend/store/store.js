"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
var toolkit_1 = require("@reduxjs/toolkit");
var cartSlice_1 = require("./features/cart/cartSlice");
exports.store = (0, toolkit_1.configureStore)({
    reducer: {
        cart: cartSlice_1.default, // Sepetimizi ana depoya ekledik
    },
});
//# sourceMappingURL=store.js.map