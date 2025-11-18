const UserAnswer = require("../models/userAnswers")
const knex = require('../database/knex'); // your Knex instance

class QuestionService {

    static async saveUserAnswers(userAnswer, { userId }) {
        const answer = new UserAnswer(userAnswer);
        let id = 0;


        try {
            await knex.transaction(async (trx) => {
                let existingId = await trx("user_answers")
                    .select("id")
                    .where("id", answer.id)
                    .first();

                const existingAnswerId = existingId?.id ?? 0;

                if (existingAnswerId > 0) {

                    await trx("user_answers")
                        .where("id", answer.id)
                        .update({
                            user_id: userId,
                            question_id: answer.questionId,
                            answer_text: answer.answerText,
                            answer_json: JSON.stringify(answer.answerJson),
                            selected_options: JSON.stringify(answer.selectedOptions),
                            updated_at: knex.fn.now(),
                            version: answer.version ?? 0
                        })
                    id = answer.id;
                } else {
                    const [answerId] = await trx("user_answers")
                        .insert({
                            user_id: userId,
                            question_id: answer.questionId,
                            answer_text: answer.answerText,
                            answer_json: JSON.stringify(answer.answerJson),
                            selected_options: JSON.stringify(answer.selectedOptions),
                            version: answer.version ?? 0
                        })
                    id = answerId
                }

                await trx("user_answer_history")
                    .insert({
                        answer_id: id,
                        user_id: userId,
                        question_id: answer.questionId,
                        answer_text: answer.answerText,
                        answer_json: JSON.stringify(answer.answerJson),
                        selected_options: JSON.stringify(answer.selectedOptions),
                        version: answer.version ?? 0
                    })
            });

            return id;
        } catch (error) {
            console.error("Error saving userAnswer:", error);
            throw error;
        }

    }

    static async updateUserAnswers(userAnswer, { userId }) {
        const answer = new UserAnswer(userAnswer);
        let id = 0;

        try {
            await knex.transaction(async (trx) => {
                const [answerId] = await trx("user_answers")
                    .where("id", answer.id)
                    .update({
                        user_id: userId,
                        question_id: answer.questionId,
                        answer_text: answer.answerText,
                        answer_json: JSON.stringify(answer.answerJson),
                        selected_options: JSON.stringify(answer.selectedOptions),
                        updated_at: knex.fn.now(),
                    })
                id = answerId

                await trx("user_answer_history")
                    .insert({
                        answer_id: answerId.id,
                        user_id: userId,
                        question_id: answer.questionId,
                        answer_text: answer.answerText,
                        answer_json: JSON.stringify(answer.answerJson),
                        selected_options: JSON.stringify(answer.selectedOptions)
                    })
            });

            return id;

        } catch (error) {
            console.error("Error saving course:", error);
            throw error;
        }

    }

    static async userAnswerByChapterId({ userId, chapterId }) {
        try {
            const [userAnswers] = await knex.raw(`
                SELECT ua.id, ua.user_id AS userId, ua.question_id AS questionId, ua.answer_text AS answerText, ua.answer_json AS answerJson,
                ua.selected_options AS selectedOptions,ua.version, ua.created_at AS createdAt, ua.updated_at AS updatedAt
                FROM user_answers AS ua
                JOIN questions AS q ON ua.question_id = q.id
                WHERE ua.user_id = ? AND q.chapter_id = ?;
                `, [userId, chapterId])
            return userAnswers;

        } catch (error) {
            console.error("Error getting answers:", error);
            throw error;
        }

    }
}
module.exports = QuestionService;