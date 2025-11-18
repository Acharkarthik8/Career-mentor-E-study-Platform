const Cities = require('../models/cities');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');

module.exports = {

    getCities: async (req, res, next) => {

        try {
            // get all Cities
            const cities = await Cities.getCities();

            const citiesList = cities.map(c => new Cities(c));

            res.status(200).json(APIResponse.send(citiesList));

        } catch (error) {
            next(error)
        }
    },

    updateCityById: async (req, res, next) => {
        try {

            const { cityName } = req.body;
            const { cityId } = req.params;

            const response = await Cities.updateCityById({ cityId, cityName });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.CITY_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.UPDATED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

     deleteCityById: async (req, res, next) => {
        try {

            const { cityId } = req.params;

            const response = await Cities.deleteCityById({ cityId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.CITY_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.DELETED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

    addCity: async (req, res, next) => {

        const { cityName } = req.body;

        try {

            const existingCity = await Cities.findByCityName({ cityName });

            if (existingCity) {
                return res.status(400).json(APIResponse.failed(appConst.MESSAGES.CITY_ALREADY_FOUND))
            }

            const city = await Cities.addCity({ cityName });

            res.status(200).json(APIResponse.success(appConst.MESSAGES.REGISTER_SUCCESS));

        } catch (error) {
            next(error)
        }
    },
}