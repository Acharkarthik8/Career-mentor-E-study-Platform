const States = require('../models/states');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');

module.exports = {

    getStates: async (req, res, next) => {

        try {
            // get all States
            const states = await States.getStates();

            const statesaList = states.map((state) => new States(state));

            res.status(200).json(APIResponse.send(statesaList));

        } catch (error) {
            next(error)
        }
    },

    updateStateById: async (req, res, next) => {
        try {

            const { stateName } = req.body;
            const { stateId } = req.params;

            const response = await States.updateStateById({ stateId, stateName });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.STATE_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.UPDATED_SUCCESSFULLY, response));

        } catch (error) {
            next(error);
        }
    },

    deleteStateById: async (req, res, next) => {
        try {

            const { stateId } = req.params;

            const response = await States.deleteCityById({ stateId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.STATE_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.DELETED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

    addState: async (req, res, next) => {

        const { stateName } = req.body;

        try {

            const existingState = await States.findByStateName({ stateName });

            if (existingState) {
                return res.status(400).json(APIResponse.failed(appConst.MESSAGES.STATE_ALREADY_FOUND))
            }

            const state = await States.addState({ stateName });

            res.status(200).json(APIResponse.success(appConst.MESSAGES.REGISTER_SUCCESS));

        } catch (error) {
            next(error)
        }
    },
}