const knex = require('../database/knex'); // your Knex instance


class Country {
    constructor({ id, country_name }) {
        this.id = id;
        this.country_name = country_name;
    }


    toJSON() {
        return {
            countryId: this.id,
            countryName: this.country_name
        }
    }

    // return all languages
    static async getCountries() {
        return await knex('countries')
            .select('id', 'country_name')
            .whereNull('deleted_at')
            .orderBy('id');
    }

    static async updateCountryById({ countryId, countryName }) {
        const updated = await knex("countries")
            .where({ id: countryId })
            .update({ country_name: countryName, updated_at: knex.fn.now() });
        return updated;
    }

    static async deleteCountryById({ countryId }) {
        const updated = await knex("countries")
            .where({ id: countryId })
            .update({ deleted_at: knex.fn.now() });
        return updated;
    }

    static async addCountry({ countryName }) {
        const [id] = await knex('countries').insert({
            country_name: countryName
        });
        // const newUser = await knex('users').where({ id }).first();
        return id;
    }

    static async findByCountryName({ countryName }) {
        const data = await knex('countries').where({ country_name: countryName }).first();
        return data ? data : null;
    }
}
module.exports = Country;