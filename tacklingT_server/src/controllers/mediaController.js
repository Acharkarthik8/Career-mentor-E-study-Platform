const mediaModel = require('../models/mediaModel.js');
const APIResponse = require('../utils/apiResponse.js');
const APP_CONSTANTS = require('../constants/appConstants.js');
const path = require('path');
const fs = require('fs');


module.exports = {

    uploadMedia: async (req, res, next) => {
        try {


            if (!req.file) {
                return res.status(400).json(APIResponse.failed('No file uploaded'));
            }

            const { userId, email, phoneNumber, roleId, languageId } = req.user;
            const fileType = req.file.mimetype.startsWith('video') ? 'video' : 'image';


            const filePath = req.body?.filePath || 'default';
            const targetFolder = path.join(process.cwd(), 'uploads', filePath);
            fs.mkdirSync(targetFolder, { recursive: true });

            const oldPath = req.file.path;
            const newPath = path.join(targetFolder, req.file.originalname);
            const storeFilePath = `uploads/${filePath}/${req.file.originalname}`;

            fs.renameSync(oldPath, newPath);

            // Save info in DB
            const media = await mediaModel.saveMedia({
                storeFilePath,
                fileType,
                userId,
            });

            res.status(200).json(APIResponse.success(APP_CONSTANTS.MESSAGES.MEDIA_UPLOAD_SUCCESSFULLY, media));
        } catch (error) {
            next(error);
        }
    },


}

