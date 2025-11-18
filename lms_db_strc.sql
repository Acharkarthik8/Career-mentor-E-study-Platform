
-- migration scripts
   npm run migrate:make create_core_tables
   npx knex migrate:list
   npx knex migrate:rollback

  

CREATE TABLE countries (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  country_name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAM ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL
)

CREATE TABLE states (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  state_name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL
)

CREATE TABLE cities (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  city_name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL
)

-- Language Table (for filtering)
CREATE TABLE languages (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  l_code CHAR(5) NOT NULL, 
  l_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL
);

CREATE TABLE entities(
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  entity_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  address TEXT,
  country_id BIGINT,
  state_id BIGINT,
  city_id BIGINT,
  logo_url VARCHAR(500),
  is_active TINYINT(1) DEFAULT 1
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL,

  FOREIGN KEY (country_id) REFERENCES countries(id),
  FOREIGN KEY (state_id) REFERENCES states(id),
  FOREIGN KEY (city_id) REFERENCES cities(id),

)

-- Roles and Users
CREATE TABLE roles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  role_name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL
);

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  role_id BIGINT,
  user_name VARCHAR(100),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  language_id BIGINT NOT NULL,
  is_active TINYINT(1) DEFAULT 1
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL,

  FOREIGN KEY (role_id) REFERENCES roles (id)
  FOREIGN KEY (language_id) REFERENCES languages (id)
);

-- Courses
CREATE TABLE courses (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  language_id BIGINT NOT NULL,  
  author_id BIGINT,
  thumbnail_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_published TINYINT(1) DEFAULT 0,
  deleted_at TIMESTAMP DEFAULT NULL,

  FOREIGN KEY (language_id) REFERENCES languages (id)
  FOREIGN KEY (author_id) REFERENCES users (id)
);

-- Media (images/videos uploaded through Quill editor)
CREATE TABLE media (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  file_url VARCHAR(1024) NOT NULL,
  file_type ENUM('image','video') NOT NULL,
  uploaded_by BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (uploaded_by) REFERENCES users (id)
);

-- Chapters
CREATE TABLE chapters (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  course_id BIGINT NOT NULL,
  title VARCHAR(255),
  description TEXT,
  position BIGINT NOT NULL,
  type ENUM('quill','video','image') DEFAULT 'quill',
  content LONGTEXT,          
  hasQuestion BOOLEAN DEFAULT FALSE
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP DEFAULT NULL,

  FOREIGN KEY (course_id) REFERENCES courses (id),
  FOREIGN KEY (media_id) REFERENCES media (id)
);

CREATE TABLE chapter_media (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  course_id BIGINT,
  chapter_id BIGINT,
  media_id BIGINT NOT NULL,
  PRIMARY KEY (chapter_id, media_id),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE,
  FOREIGN KEY (media_id) REFERENCES media(id) ON DELETE CASCADE
);

-- CREATE TABLE questions (
--   id BIGINT AUTO_INCREMENT PRIMARY KEY,
--   course_id BIGINT NOT NULL,
--   chapter_id BIGINT NULL,
--   question_text TEXT NOT NULL,
--   type ENUM('single_choice','multiple_choice','text') DEFAULT 'single_choice',

--   FOREIGN KEY (course_id) REFERENCES courses(id),
--   FOREIGN KEY (chapter_id) REFERENCES chapters (id)
-- );

-- CREATE TABLE  choices (
--   id BIGINT AUTO_INCREMENT PRIMARY KEY,
--   question_id BIGINT NOT NULL,
--   choice_text VARCHAR(255),
--   is_correct TINYINT(1) DEFAULT 0,

--   FOREIGN KEY (question_id) REFERENCES questions(id)
-- );


-- Questions Table
CREATE TABLE questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    chapter_id INT NOT NULL,
    question_type ENUM('textarea', 'radio', 'checkbox', 'table_input') NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    order_number INT NOT NULL,
    is_required BOOLEAN DEFAULT FALSE,
    config JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP DEFAULT NULL,
    FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE,
    INDEX idx_chapter (chapter_id),
    INDEX idx_order (order_number),
    INDEX idx_type (question_type)
);

-- Question Options Table (for radio/checkbox)
CREATE TABLE question_options (
    id INT PRIMARY KEY AUTO_INCREMENT,
    question_id INT NOT NULL,
    option_text VARCHAR(500) NOT NULL,
    option_value VARCHAR(100) NOT NULL,
    order_number INT NOT NULL,
    is_other_option BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    INDEX idx_question (question_id),
    INDEX idx_order (order_number)
);

-- User Answers Table
CREATE TABLE user_answers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    question_id INT NOT NULL,
    answer_text TEXT,
    answer_json JSON,
    selected_options JSON,
    version INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    INDEX idx_user_question (user_id, question_id),
    INDEX idx_user (user_id),
    UNIQUE KEY unique_user_question_version (user_id, question_id, version)
);

-- Answer History Table (for tracking edits)
CREATE TABLE user_answer_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    answer_id INT NOT NULL,
    user_id INT NOT NULL,
    question_id INT NOT NULL,
    answer_text TEXT,
    answer_json JSON,
    selected_options JSON,
    version INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (answer_id) REFERENCES user_answers(id) ON DELETE CASCADE,
    INDEX idx_answer (answer_id)
);


-- Enrollments
-- CREATE TABLE enrollments (
--   id BIGINT AUTO_INCREMENT PRIMARY KEY,
--   user_id BIGINT NOT NULL,
--   course_id BIGINT NOT NULL,
--   enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   progress_percent DECIMAL(5,2) DEFAULT 0,

--   FOREIGN KEY (user_id) REFERENCES users(id),
--   FOREIGN KEY (course_id) REFERENCES courses (id)
-- );

-- Reading progress tracking
CREATE TABLE reading_progress (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  course_id BIGINT NOT NULL,
  chapter_id BIGINT NULL,
  last_read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  -- progress_position VARCHAR(255),
  is_completed TINYINT(1) DEFAULT 0,

  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id),
  FOREIGN KEY (chapter_id) REFERENCES chapters (id)
  INDEX idx_user (user_id)
  INDEX idx_course (course_id)
  INDEX idx_chapter (chapter_id)
);


-- CREATE TABLE  user_answers (
--   id BIGINT AUTO_INCREMENT PRIMARY KEY,
--   user_id BIGINT NOT NULL,
--   question_id BIGINT NOT NULL,
--   choice_id BIGINT NULL,
--   text_answer TEXT NULL,
--   is_correct TINYINT(1),
--   answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

--   FOREIGN KEY (user_id) REFERENCES users(id),
--   FOREIGN KEY (question_id) REFERENCES questions(id),
--   FOREIGN KEY (choice_id) REFERENCES choices (id)
-- );

-- Dump API error

CREATE TABLE http_error_logs (
  hel_rid BIGINT AUTO_INCREMENT PRIMARY KEY,
  error_description TEXT,
  created_datetime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  request_context TEXT
)

-- Insert Queries

INSERT INTO countries(country_name) VALUES ('India');

INSERT INTO states(state_name) VALUES ('Karnataka'),('Tamil Nadu'),('Maharashtra');

INSERT INTO cities(city_name) VALUES ('Bangalore'),('Chennai'),('Mumbai');

INSERT INTO languages(l_code, l_name) VALUES ('kn', 'Kannada'), ('ta', 'Tamil'),('hi', 'Hindi'),('en', 'English');

INSERT INTO entities (entity_name, email, phone_number, address, country_id, state_id, city_id) VALUES
('PharmIT Service Pvt Ltd', 'pharamait@gmail.com', '9876543212', 'Manipal', 1, 1, 1);

INSERT INTO roles(role_name) VALUES
('Super Admin'),
 ('Admin'),
 ('User')

INSERT INTO users(user_name, )

INSERT INTO `users`( `role_id`, `user_name`, `email`, `password`, `phone_number`, `language_id`, `is_active`) 
VALUES ('1','admin','admin@gmail.com','$2b$10$Pbzv83eGAaAkAxihla9Mde7jFfgdEPExzOWFsL5MVCCmIqKcvqZLG','9876543210','4','1');