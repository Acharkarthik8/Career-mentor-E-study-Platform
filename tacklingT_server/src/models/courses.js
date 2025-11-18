const { QuestionType } = require('../constants/enum/questionType');
const knex = require('../database/knex'); // your Knex instance
const Chapter = require('./chapter')


class Course {
    constructor({ id, title, description, languageId, authorId, thumbnailUrl, isPublished, parentCourseId,
        chapters = [], created_at, isOptional }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.language_id = languageId;
        this.author_id = authorId;
        this.thumbnail_url = thumbnailUrl;
        this.is_published = isPublished;
        this.parent_course_id = parentCourseId;
        this.chapters = chapters.map((ch) => new Chapter(ch));
        this.created_at = created_at;
        this.isOptional = isOptional;

    }


    toJSON() {
        return {
            id: this.id,
            title: this.title,
            description: this.description,
            languageId: this.language_id,
            authorId: this.author_id,
            thumbnailUrl: this.thumbnail_url,
            isPublished: this.is_published,
            parentCourseId: this.parent_course_id,
            chapters: this.chapters.map(ch => ch.toJSON()),
            createdAt: this.created_at,
            isOptional: this.isOptional,
        }
    }

    // return parent courses
    static async getBaseCourse() {
        return await knex('courses')
            .select('id', 'title', 'description', 'language_id', 'author_id', 'parent_course_id')
            .whereNull('parent_course_id')
            .whereNull('deleted_at')
            .orderBy('id', 'desc');
    }

    static async saveCourse({ title, description, language_id, parent_course_id, userId, isOptional }) {
        let id = 0;
        try {
            await knex.transaction(async (trx) => {
                // === Insert course ===
                const [courseId] = await trx("courses")
                    .insert({
                        title: title,
                        description: description,
                        language_id: language_id,
                        author_id: userId,
                        // thumbnail_url: course.thumbnail_url,
                        parent_course_id: (parent_course_id == 0 ? null : parent_course_id),
                        isOptional: isOptional ? 1 : 0
                    });

                id = courseId;
            });
            return id;
            // console.log("Course saved successfully");
        } catch (error) {
            console.error("Error saving course:", error);
            throw error;
        }
    }

    static async saveChapter(courseData, { userId }) {
        // console.log("coourseData", courseData);
        const course = new Course(courseData);


        let id = 0;
        try {
            await knex.transaction(async (trx) => {
                // === Update course ===
                await trx("courses")
                    .where("id", course.id)
                    .update({
                        thumbnail_url: course.thumbnail_url,
                    });

                // === Insert chapters ===
                for (const ch of course.chapters) {
                    const [chapterId] = await trx("chapters").insert({
                        course_id: course.id,
                        title: ch.name,
                        content: ch.content,
                        position: 0,
                        hasQuestion: ch.hasQuestions ? 1 : 0
                    });

                    // === Insert questions ===
                    for (const q of ch.questions) {
                        const [questionId] = await trx("questions")
                            .insert({
                                chapter_id: chapterId,
                                question_type: q.questionType,
                                title: q.title,
                                description: q.description,
                                order_number: q.orderNumber,
                                is_required: q.isRequired,
                                config: JSON.stringify(q.config),
                            });

                        // === Insert options if applicable ===
                        if ([QuestionType.CHECKBOX, QuestionType.RADIO].includes(q.questionType) && q.questionOptions?.length > 0) {
                            const choiceData = q.questionOptions.map((opt) => ({
                                question_id: questionId,
                                option_text: opt.optionText,
                                option_value: opt.optionValue,
                                order_number: opt.orderNumber,
                                is_other_option: opt.isOtherOption
                            }));

                            await trx("question_options").insert(choiceData);
                        }
                    }

                    // === Update chapter media ===
                    if (ch.mediaIds && ch.mediaIds.length > 0) {
                        for (const id of ch.mediaIds) {
                            await trx("chapter_media")
                                .where({ media_id: id })
                                .update({
                                    course_id: course.id,
                                    chapter_id: chapterId,
                                });
                        }
                    }
                }

                id = course.id;
            });
            return id;
            // console.log("Course saved successfully");
        } catch (error) {
            console.error("Error saving course:", error);
            throw error;
        }
    }

    static async getCourseList({ languageId }) {

        try {
            let query = `
            SELECT
                c.id AS course_id,
                c.title AS course_title,
                c.description,
                c.thumbnail_url,
                c.language_id,
                c.author_id,
                c.isOptional,
                (
                    SELECT JSON_ARRAYAGG(
                    JSON_OBJECT(
                        'chapter_id', ch.id,
                        'chapter_title', ch.title,
                        'chapter_content', ch.content,
                        'hasQuestion', ch.hasQuestion,
                        'chapter_video', (
                        SELECT JSON_OBJECT(
                            'media_id', m.id,
                            'file_url', m.file_url
                        )
                        FROM chapter_media cm
                        JOIN media m
                            ON m.id = cm.media_id
                        AND m.file_type = 'video'
                        WHERE cm.chapter_id = ch.id
                            AND cm.course_id = c.id
                            AND cm.deleted_at IS NULL
                        ORDER BY m.created_at ASC
                        LIMIT 1
                        ),
                        'questions',
                        (
                            SELECT JSON_ARRAYAGG(
                            JSON_OBJECT(
                                'id', q.id,
                                'question_type', q.question_type,
                                'title', q.title,
                                'description', q.description,
                                'order_number', q.order_number,
                                'is_required', q.is_required,
                                'config', q.config,
                                'options',
                                (
                                    SELECT JSON_ARRAYAGG(
                                    JSON_OBJECT(
                                        'id', qo.id,
                                        'option_text', qo.option_text,
                                        'option_value', qo.option_value,
                                        'order_number', qo.order_number,
                                        'is_other_option', qo.is_other_option
                                    )
                                    )
                                    FROM question_options qo
                                    WHERE qo.question_id = q.id
                                )
                            )
                            )
                            FROM questions q
                            WHERE q.chapter_id = ch.id
                            AND q.deleted_at IS NULL
                        )
                    )
                    )
                    FROM chapters ch
                    WHERE ch.course_id = c.id
                    AND ch.deleted_at IS NULL
                ) AS chapters
                FROM courses c
                WHERE c.deleted_at IS NULL
            `;

            if (languageId > 0) {
                query += `AND c.language_id = ${languageId}`;
            }

            const rows = await knex.raw(query);

            const courses = [];

            for (const row of rows[0]) {
                // === COURSE ===
                let course = courses.find(c => c.id === row.course_id);
                if (!course) {
                    course = {
                        id: row.course_id,
                        title: row.course_title,
                        description: row.description,
                        thumbnail_url: row.thumbnail_url,
                        language_id: row.language_id,
                        author_id: row.author_id,
                        isOptional: row.isOptional == 1 ? true : false,
                        chapters: []
                    };
                    courses.push(course);
                }

                // === CHAPTERS ===
                if (Array.isArray(row.chapters)) {
                    row.chapters.forEach(ch => {

                        const chapter = {
                            id: ch.chapter_id,
                            name: ch.chapter_title,
                            content: ch.chapter_content,
                            hasQuestions: ch.hasQuestion == 1 ? true : false,
                            chapterVideoUrl: ch.chapter_video?.file_url || null,
                            chapterVideoId: ch.chapter_video?.media_id || 0,
                            isVideoDeleted: false,
                            questions: []
                        };

                        // === QUESTIONS ===
                        if (Array.isArray(ch.questions)) {
                            ch.questions.forEach(q => {
                                const question = {
                                    id: q.id,
                                    questionType: q.question_type,
                                    title: q.title,
                                    description: q.description,
                                    order_number: q.order_number,
                                    isRequired: q.is_required,
                                    config: q.config,
                                    questionOptions: [],
                                    isDeleted: false
                                };

                                // === OPTIONS ===
                                if (Array.isArray(q.options)) {
                                    q.options.forEach(opt => {
                                        question.questionOptions.push({
                                            id: opt.id,
                                            option_text: opt.option_text,
                                            option_value: opt.option_value,
                                            order_number: opt.order_number,
                                            is_other_option: !!opt.is_other_option
                                        });
                                    });
                                }

                                chapter.questions.push(question);
                            });
                        }

                        course.chapters.push(chapter);
                    });
                }
            }

            // console.log(Array.from(courses.chapter));

            return Array.from(courses);
        } catch (error) {
            console.error("Error fetching course list:", error);
            throw error;
        }
    }

    static async updateCourse({ courseId, title, description, language_id, parent_course_id, userId, isOptional }) {
        try {
            let id = 0;
            await knex.transaction(async (trx) => {
                // === Insert course ===
                await trx("courses")
                    .where({ id: courseId })
                    .update({
                        title: title,
                        description: description,
                        language_id: language_id,
                        author_id: userId,
                        // thumbnail_url: course.thumbnail_url,
                        parent_course_id: (parent_course_id == 0 ? null : parent_course_id),
                        isOptional: isOptional ? 1 : 0,
                        updated_at: knex.fn.now(),
                    });

                id = courseId;
            });
            return id;
            // console.log("Course saved successfully");
        } catch (error) {
            console.error("Error saving course:", error);
            throw error;
        }
    }

    static async updateChapter(courseData) {
        const course = new Course(courseData);
        let courseId = course.id;

        try {
            await knex.transaction(async (trx) => {

                // === Update course ===
                if (course.thumbnail_url) {
                    await trx("courses")
                        .where("id", courseId)
                        .update({
                            thumbnail_url: course.thumbnail_url,
                        });
                }

                for (const ch of course.chapters) {
                    let chapterId = ch.id;

                    const existingId = await trx("chapters")
                        .select("id")
                        .where("id", chapterId)
                        .first();

                    chapterId = existingId?.id ?? 0;

                    // === Update or insert chapter ===
                    if (chapterId > 0) {
                        // Update existing chapter
                        await trx("chapters")
                            .where("id", chapterId)
                            .update({
                                title: ch.name,
                                content: ch.content,
                                position: ch.position || 0,
                                updated_at: knex.fn.now(),
                                hasQuestion: ch.hasQuestions ? 1 : 0
                            });

                        if (ch.hasDeleted === 1) {
                            this.deleteChapter({ chapterId });
                        }
                    } else {
                        // Insert new chapter
                        const [newChapterId] = await trx("chapters").insert({
                            course_id: courseId,
                            title: ch.name,
                            content: ch.content,
                            position: ch.position || 0,
                            hasQuestion: ch.hasQuestions ? 1 : 0
                        });
                        chapterId = newChapterId;
                    }

                    // === Update or insert questions ===
                    for (const q of ch.questions) {

                        let questionId = q.id;

                        const existingId = await trx("questions")
                            .select("id")
                            .where("id", questionId)
                            .first();


                        questionId = existingId?.id ?? 0;


                        if (questionId > 0) {
                            // Update existing question
                            await trx("questions")
                                .where("id", questionId)
                                .update({
                                    chapter_id: chapterId,
                                    question_type: q.questionType,
                                    title: q.title,
                                    description: q.description,
                                    order_number: q.orderNumber,
                                    is_required: q.isRequired,
                                    config: JSON.stringify(q.config),
                                    updated_at: knex.fn.now(),
                                });

                            // Delete existing choices (if applicable)
                            if ([QuestionType.CHECKBOX, QuestionType.RADIO].includes(q.questionType)) {
                                await trx("question_options").where("question_id", questionId).del();
                            }

                            if (q.isDeleted) {
                                await trx('questions')
                                    .where("id", q.id)
                                    .update({ deleted_at: knex.fn.now() })
                            }

                        } else {
                            // Insert new question
                            const [newQuestionId] = await trx("questions").insert({
                                chapter_id: chapterId,
                                question_type: q.questionType,
                                title: q.title,
                                description: q.description,
                                order_number: q.orderNumber,
                                is_required: q.isRequired,
                                config: JSON.stringify(q.config),
                            });
                            questionId = newQuestionId;
                        }

                        // === Insert choices if applicable ===
                        if ([QuestionType.CHECKBOX, QuestionType.RADIO].includes(q.questionType) && q.questionOptions?.length > 0) {
                            const choiceData = q.questionOptions.map((opt) => ({
                                question_id: questionId,
                                option_text: opt.optionText,
                                option_value: opt.optionValue,
                                order_number: opt.orderNumber,
                                is_other_option: !!opt.isOtherOption
                            }));
                            await trx("question_options").insert(choiceData);
                        }

                    }

                    // === Update chapter media ===
                    if (ch.mediaIds?.length > 0) {
                        for (const mediaId of ch.mediaIds) {
                            // Upsert chapter_media
                            const exists = await trx("chapter_media")
                                .where({ media_id: mediaId })
                                .first();

                            if (exists) {
                                await trx("chapter_media")
                                    .where({ media_id: mediaId })
                                    .update({ course_id: courseId, chapter_id: chapterId });
                            } else {
                                await trx("chapter_media").insert({
                                    course_id: courseId,
                                    chapter_id: chapterId,
                                    media_id: mediaId,
                                });
                            }
                        }
                    }

                    if (ch.isVideoDeleted && ch.chapterVideoId) {
                        await trx("chapter_media")
                            .where({ media_id: ch.chapterVideoId, chapter_id: chapterId, course_id: courseId })
                            .update({ deleted_at: knex.fn.now() });
                    }
                }
            });

            return courseId;
        } catch (error) {
            console.error("Error updating course:", error);
            throw error;
        }
    }


    static async getLanguagesByParentCourseId({ parentCourseId }) {
        const languageIds = await knex("courses")
            .where((qb) => {
                qb.where("id", parentCourseId) // base course
                    .orWhere("parent_course_id", parentCourseId); // its child courses
            })
            .distinct("language_id")
            .pluck("language_id");

        return languageIds;
    }

    static async deleteCourse({ courseId }) {
        const updated = await knex("courses")
            .where({ id: courseId })
            .update({ deleted_at: knex.fn.now() });
        return updated;
    }

    static async deleteChapter({ chapterId }) {
        const updated = await knex("chapters")
            .where({ id: chapterId })
            .update({ deleted_at: knex.fn.now() });
        return updated;
    }
}
module.exports = Course;