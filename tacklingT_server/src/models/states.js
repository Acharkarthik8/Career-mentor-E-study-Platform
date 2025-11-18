const knex = require('../database/knex'); // your Knex instance


class States {
    constructor({ id, state_name }) {
        this.id = id;
        this.state_name = state_name;
    }


    toJSON() {
        return {
            stateId: this.id,
            stateName: this.state_name
        }
    }

    // return all languages
    static async getStates() {
        return await knex('states')
            .select('id', 'state_name')
            .whereNull('deleted_at')
            .orderBy('id');
    }

        static async updateStateById({ stateId, stateName }) {
            const updated = await knex("states")
            .where({ id: stateId })
                .update({ state_name: stateName, updated_at: knex.fn.now() });
        return updated;
    }

    static async deleteStateById({ stateId }) {
        const updated = await knex("states")
            .where({ id: stateId })
            .update({ deleted_at: knex.fn.now() });
        return updated;
    }

    static async addState({ stateName }) {
        const [id] = await knex('states').insert({
            state_name: stateName
        });
        // const newUser = await knex('users').where({ id }).first();
        return id;
    }

    static async findByStateName({ stateName }) {
        console.log(stateName);

        const data = await knex('states').where({ state_name: stateName }).first();
        return data ? data : null;
    }
}
module.exports = States;