const knex = require('../database/knex'); // your Knex instance
const bcrypt = require('bcryptjs');

class User {
  constructor({ id, user_name, email, is_active, role_id, language_id, phone_number }) {
    this.id = id;
    this.user_name = user_name;
    this.email = email;
    this.is_active = is_active;
    this.role_id = role_id;
    this.language_id = language_id;
    this.phone_number = phone_number;
  }

  get isActive() {
    return this.is_active === 1;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.user_name,
      email: this.email,
      isActive: this.isActive,
      roleId: this.role_id,
      languageId : this.language_id,
      phoneNumber: this.phone_number
    };
  }

  static async findByEmail(email) {
    const data = await knex('users').where({ email }).first();
    return data ? new User(data) : null;
  }

  static async create({ userName, email, password, phoneNumber, roleId, languageId }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [id] = await knex('users').insert({
      user_name: userName,
      email,
      password: hashedPassword,
      phone_number: phoneNumber,
      is_active: 1,
      role_id: roleId,
      language_id: languageId
    });
    const newUser = await knex('users').where({ id }).first();
    return new User(newUser);
  }

  static async findUserByEmail(email) {

    const data = await knex('users')
      .where({email})
      .whereNull('deleted_at')
      .first();

      return data ? data: null;
  }


  // update language id when login
  static async insertLangToUser(languageId, userId) {
    await knex('users')
      .where({ id: userId })
      .update({ language_id: languageId });
  }

  static async updateUserById({ userId, userName, email, phoneNumber, roleId, isActive, languageId }) {
    const status = isActive ? 1 : 0;

    const updated = await knex("users")
      .where({ id: userId })
      .update({
        user_name: userName, email: email, phone_number: phoneNumber,
        role_id: roleId, is_active: status, language_id: languageId, updated_at: knex.fn.now()
      });
    return updated;
  }

  static async deleteUserById({ userId }) {
    const updated = await knex("users")
      .where({ id: userId })
      .update({ deleted_at: knex.fn.now() });
    return updated;
  }

  static async getAllUsers() {
    const data = await knex('users')
      .select('id', 'user_name', 'email', 'phone_number', 'is_active', 'role_id', 'language_id')
      .whereNotIn('role_id', [1, 2]) // exclude roleId 1 and 2
      .whereNull('deleted_at');

    return data ? data : null;
  }

  static async getAllRoles() {
    const data = await knex('roles')
      .select('id', 'role_name')
      .whereNull('deleted_at');

    return data ? data : null;
  }
}

module.exports = User;
