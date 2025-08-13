"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.multerUploadUserImage = void 0;
const multer_1 = require("multer");
const path_1 = require("path");
const createMulterStorage = (endpoint) => {
    return (0, multer_1.diskStorage)({
        destination: endpoint,
        filename: (req, file, cb) => {
            cb(null, `${Date.now()}${(0, path_1.extname)(file.originalname)}`);
        }
    });
};
exports.multerUploadUserImage = createMulterStorage('./images');
//# sourceMappingURL=multer.js.map