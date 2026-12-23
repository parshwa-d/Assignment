
const db = require("./db");

async function getAllCourses() {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
}

async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE id = ?", [courseId]
    );
    return rows[0] || null;
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        "INSERT INTO courses (courseName, description, startDate, endDate, totalPlannedHours, status) VALUES (?, ?, ?, ?, ?, 'active')",
        [courseName, description, startDate, endDate, totalPlannedHours]
    );
    return result.insertId;
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        "UPDATE courses SET courseName=?, description=?, startDate=?, endDate=?, totalPlannedHours=? WHERE id=?",
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );
    return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status=? WHERE id=?",
        [status, courseId]
    );
    return result.affectedRows;
}

async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE id=?", [courseId]
    );
    return result.affectedRows;
}

async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status=?", [status]
    );
    return rows;
}

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
