const UserReading = require("../models/userReading")
const knex = require('../database/knex'); // your Knex instance

class UserService {

    static async saveUserReading(userReading) {
        const reading = new UserReading(userReading);
        
        let id = 0;
        try {
            await knex.transaction(async (trx) => {
                const [readingId] = await trx("reading_progress")
                    .insert({
                        user_id: reading.userId,
                        course_id: reading.courseId,
                        chapter_id: reading.chapterId,
                        is_completed: reading.isCompleted
                    })
                id = readingId;
            })
            return id;
        } catch (error) {
            console.error("Error saving userReading:", error);
            throw error;
        }
    }

    static async listUserProgress({userId}) {
        try {
            const [userProgress] = await knex.raw(
                `
                SELECT 
                rp.course_id AS courseId,
                COALESCE(
                    JSON_ARRAYAGG(
                    CASE WHEN rp.is_completed = 1 THEN rp.chapter_id END
                    ),
                    JSON_ARRAY()
                ) AS completedChapters,
                (
                    SELECT rp2.chapter_id
                    FROM reading_progress rp2
                    WHERE rp2.course_id = rp.course_id 
                    AND rp2.is_completed = 0
                    ORDER BY rp2.last_read_at DESC
                    LIMIT 1
                ) AS lastAccessedChapter
                FROM reading_progress rp
                WHERE rp.user_id = ?
                GROUP BY rp.course_id
             `,[userId])

             return userProgress ?? [];

        } catch (error) {
            console.error("Error saving userReading:", error);
            throw error;
        }
    }

    static async getReadingProgressById({userId, chapterId, courseId}) {
        const progressId = await knex("reading_progress")
        .select("id")
        .where("user_id", userId)
        .where("course_id", courseId)
        .where("chapter_id", chapterId)
        .first();
        return progressId ? progressId.id : null;
    }

    static async getquestionWithAnswerList({userId}) {
        const [workSheetList] = await knex.raw(`
            SELECT
                q.id AS questionId,
                q.chapter_id AS chapterId,
                q.question_type AS questionType,
                q.title,
                q.description,
                q.order_number AS orderNumber,
                q.is_required AS isRequired,
                q.config,

                COALESCE(
                    (
                    SELECT JSON_ARRAYAGG(
                        JSON_OBJECT(
                        'id', qo.id,
                        'optionText', qo.option_text,
                        'optionValue', qo.option_value,
                        'orderNumber', qo.order_number,
                        'isOtherOption', qo.is_other_option
                        )
                    )
                    FROM question_options qo
                    WHERE qo.question_id = q.id
                    ),
                    JSON_ARRAY()
                ) AS questionOptions,

                COALESCE(
                    (
                    SELECT JSON_ARRAYAGG(
                        JSON_OBJECT(
                        'id', ua.id,
                        'userId', ua.user_id,
                        'answerText', ua.answer_text,
                        'answerJson', ua.answer_json,
                        'selectedOptions', ua.selected_options,
                        'version', ua.version,
                        'createdAt', ua.created_at,
                        'updatedAt', ua.updated_at
                        )
                    )
                    FROM user_answers ua
                    WHERE ua.question_id = q.id
                        AND ua.user_id = ?
                    ORDER BY ua.created_at ASC
                    ),
                    JSON_ARRAY()
                ) AS userAnswers

                FROM questions q
                WHERE q.chapter_id IN (
                SELECT DISTINCT chapter_id FROM user_answers WHERE user_id = ?
                )
                ORDER BY q.order_number ASC;
            `, [userId, userId])

            return workSheetList ? workSheetList : [];
    }

    static async getDashboardData() {
        const [dashboardData] = await knex.raw(`
            SELECT 
                (SELECT COUNT(*) FROM users WHERE deleted_at IS NULL) AS totalUsers,
                (SELECT COUNT(*) FROM courses WHERE deleted_at IS NULL) AS totalCourses,
                (SELECT COUNT(*) FROM languages WHERE deleted_at IS NULL) AS totalLanguages,
                (SELECT COUNT(*) FROM states WHERE deleted_at IS NULL) AS totalStates,
                (SELECT COUNT(*) FROM cities WHERE deleted_at IS NULL) AS totalCities,
                (SELECT COUNT(*) FROM countries WHERE deleted_at IS NULL) AS totalCountries;
            `)

        return dashboardData ? dashboardData : null;
    }

    static async courseFilms() {
        const [films] = await knex.raw(`
            SELECT 
                c.id AS courseId,
                c.title AS courseName,
                ch.id AS chapterId,
                ch.title AS chapterName,
                m.file_url AS filmUrl
            FROM courses c
            JOIN chapters ch ON ch.course_id = c.id
            JOIN chapter_media cm ON cm.chapter_id = ch.id
            JOIN media m ON m.id = cm.media_id
            WHERE  m.file_type = ?
            AND c.deleted_at IS NULL
            AND ch.deleted_at IS NULL
            AND cm.deleted_at IS NULL;
      `, ['video'])

        return films ? films : [];
    }

}
module.exports = UserService;