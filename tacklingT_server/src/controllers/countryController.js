const Country = require('../models/country');
const APIResponse = require('../utils/apiResponse');
const appConst = require('../constants/appConstants');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const { use } = require('react');
// const jwtConfig = require('../config/jwt');
// const Languages = require('../models/language')


module.exports = {

    getCountries: async (req, res, next) => {

        try {
            // get all countries
            const countries = await Country.getCountries();
            
            const countryList = countries.map(c => new Country(c));

            res.status(200).json(APIResponse.send(countryList));

        } catch (error) {
            next(error)
        }
    },

    updateCountryById: async (req, res, next) => {
        try {

            const { countryName } = req.body;
            const { countryId } = req.params;

            const response = await Country.updateCountryById({ countryId, countryName });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.COUNTRY_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.UPDATED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

     deleteCountryById: async (req, res, next) => {
        try {

            const { countryId } = req.params;

            const response = await Country.deleteCountryById({ countryId });

            if (!response) {
                res.status(401).json(APIResponse.failed(appConst.MESSAGES.COUNTRY_NOT_FOUND))
            }
            res.status(200).json(APIResponse.success(appConst.MESSAGES.DELETED_SUCCESSFULLY));

        } catch (error) {
            next(error);
        }
    },

    addCountry: async (req, res, next) => {

        const { country_name } = req.body;

        try {

            const existingCountry = await Country.findByCountryName({ country_name });

            if (existingCountry) {
                return res.status(400).json(APIResponse.failed(appConst.MESSAGES.COUNTRY_ALREADY_FOUND))
            }


            const city = await Country.addCountry({ country_name });

            res.status(200).json(APIResponse.success(appConst.MESSAGES.REGISTER_SUCCESS));

        } catch (error) {
            next(error)
        }
    },
}