const knex = require('../database/knex');

module.exports = {
    saveMedia: async ({ storeFilePath, fileType, userId }) => {
        try {
            const [id] = await knex('media').insert({
                file_url: storeFilePath,
                file_type: fileType,
                uploaded_by: userId,
            });

            const media = await knex('media').where({ id }).first();

            const chapterMedia = await knex('chapter_media')
                .insert({ media_id: id });

            return media;
        } catch (error) {
            console.error('Error saving media:', error);
            throw error;
        }
    },

}