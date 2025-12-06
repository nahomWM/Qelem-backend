const multer = require('multer');
const path = require('path');
const fs = require('fs');

const createUploadMiddleware = (subDir, allowedTypesRegex, fileSizeLimit = 5 * 1024 * 1024) => {
    // Ensure upload directory exists
    const uploadDir = `uploads/${subDir}`;
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Configure storage
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            cb(null, `${subDir.replace('/', '-')}-${uniqueSuffix}${path.extname(file.originalname)}`);
        }
    });

    // File filter
    const fileFilter = (req, file, cb) => {
        const extname = allowedTypesRegex.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypesRegex.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error(`Invalid file type. Allowed types: ${allowedTypesRegex}`));
        }
    };

    // Create multer upload instance
    return multer({
        storage: storage,
        limits: {
            fileSize: fileSizeLimit
        },
        fileFilter: fileFilter
    });
};

module.exports = createUploadMiddleware;
