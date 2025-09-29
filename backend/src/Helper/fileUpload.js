const fs = require("fs");
const time = Math.floor(new Date() / 1000);
const sharp = require("sharp");
const { cleanString } = require("./helper");

// Directory for storing uploaded images
const imageDir = "/src/upload/";
const acceptedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];

// Generate sanitized PNG filename
async function generateFileName(file) {
    const baseName = `${file.md5}-${time}-${file.name.replace(/\s/g, '')}`;
    const cleanName = cleanString(baseName);
    return `${cleanName.split('.')[0]}.png`;
}

// Upload Image Function (stores only a single image without prefix)
exports.uploadImageInStorage = async (file) => {
    try {
        const mimetype = file.mimetype;
        if (!acceptedMimeTypes.includes(mimetype)) {
            return {
                success: 0,
                file_path: null,
                message: `Unsupported file type "${mimetype}", Supported types are ${JSON.stringify(acceptedMimeTypes)}`
            };
        }

        const fileName = await generateFileName(file);
        const filePath = `${imageDir}${fileName}`;

        const fullDirPath = process.cwd() + imageDir;
        if (!fs.existsSync(fullDirPath)) {
            fs.mkdirSync(fullDirPath, { recursive: true });
        }

        const buffer = await sharp(file.data)
            .resize({ width: 500, fit: "contain" }) // adjust size if needed
            .toFormat("png")
            .toBuffer();

        fs.writeFileSync(process.cwd() + filePath, buffer);

        return {
            success: 1,
            file_path: fileName, // returns clean filename only
            message: 'File Uploaded'
        };

    } catch (error) {
        console.error(error);
        return {
            success: 0,
            file_path: null,
            message: `File not uploaded. ${error.message}`
        };
    }
};

// Remove Image Function (without any prefix)
exports.unlinkImageFromStorage = async (fileName) => {
    try {
        if (['sm-default-avatar.png', 'sm-default-company.png'].includes(fileName)) return;

        const filePath = `${process.cwd()}${imageDir}${fileName}`;
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    } catch (error) {
        console.error(error);
        return 500;
    }
};
