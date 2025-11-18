const knex = require('../database/knex'); // your Knex instance


class Languages {
    constructor({ id, l_code, l_name }) {
        this.id = id;
        this.l_code = l_code;
        this.l_name = l_name;
    }


    toJSON() {
        return {
            languageId: this.id,
            languageCode: this.l_code,
            languageName: this.l_name
        }
    }

    // return all languages
    static async getLanguageList() {
        return await knex('languages')
            .select('id', 'l_code', 'l_name')
            .whereNull('deleted_at')
            .orderBy('id');
    }

    static async updateLanguageById({ languageId, languageName, languageCode }) {
        const updated = await knex("languages")
            .where({ id: languageId })
            .update({ l_name: languageName, l_code: languageCode, updated_at: knex.fn.now() });
        return updated;
    }

    static async deleteLanguageById({ languageId }) {
        const updated = await knex("languages")
            .where({ id: languageId })
            .update({ deleted_at: knex.fn.now() });
        return updated;
    }

    static async addLanguage({ lName, lCode }) {
        const [id] = await knex('languages').insert({
            l_name: lName,
            l_code: lCode
        });
        // const newUser = await knex('users').where({ id }).first();
        return id;
    }

    static async findByLCode({ lCode }) {
        const data = await knex('languages').where({ l_code: lCode }).first();
        return data ? data : null;
    }
}
module.exports = Languages;