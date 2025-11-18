const knex = require('../database/knex'); // your Knex instance


class Cities {
    constructor({ id, city_name }) {
        this.id = id;
        this.city_name = city_name;
    }


    toJSON() {
        return {
            cityId: this.id,
            cityName: this.city_name
        }
    }

    // return all languages
    static async getCities() {
        return await knex('cities')
            .select('id', 'city_name')
            .whereNull('deleted_at')
            .orderBy('id');
    }

    static async updateCityById({ cityId, cityName }) {
        const updated = await knex("cities")
            .where({ id: cityId })
            .update({ city_name: cityName, updated_at: knex.fn.now() });
        return updated;
    }

    static async deleteCityById({ cityId }) {
        const updated = await knex("cities")
            .where({ id: cityId })
            .update({ deleted_at: knex.fn.now() });
        return updated;
    }

    static async addCity({ cityName }) {
        const [id] = await knex('cities').insert({
            city_name: cityName
        });
        // const newUser = await knex('users').where({ id }).first();
        return id;
    }

    static async findByCityName({ cityName }) {
        const data = await knex('cities').where({ city_name: cityName }).first();
        return data ? data : null;
    }

}
module.exports = Cities;