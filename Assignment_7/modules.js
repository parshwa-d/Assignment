
const db = require("./db");

async function getAllModules() {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
}

async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE id = ?", [moduleId]
    );
    return rows[0] || null;
}

async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE courseId = ?", [courseId]
    );
    return rows;
}

async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        "INSERT INTO modules (courseId, moduleName, description, plannedHours, status) VALUES (?, ?, ?, ?, 'active')",
        [courseId, moduleName, description, plannedHours]
    );
    return result.insertId;
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        "UPDATE modules SET moduleName=?, description=?, plannedHours=? WHERE id=?",
        [moduleName, description, plannedHours, moduleId]
    );
    return result.affectedRows;
}

async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status=? WHERE id=?",
        [status, moduleId]
    );
    return result.affectedRows;
}

async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE id=?", [moduleId]
    );
    return result.affectedRows;
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
