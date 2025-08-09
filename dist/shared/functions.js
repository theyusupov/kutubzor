"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOtp = generateOtp;
const crypto_1 = require("crypto");
function generateOtp() {
    return (0, crypto_1.randomInt)(100000, 999999).toString();
}
//# sourceMappingURL=functions.js.map