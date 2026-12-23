
const db = require("./db");

const users = require("./users");
const courses = require("./courses");
const modules = require("./modules");

async function main() {
    try {
        // DATABASE CONNECTION
        await db.getConnection();
        console.log("DATABASE CONNECTED SUCCESSFULLY!");

        console.log("MAIN BEGINS!");

        // USERS MANAGEMENT
        console.log("\nALL USERS");
        const res = await users.getAllUsers();
        console.log(res);

        console.log("\nUSER BY ID");
        console.log(await users.getUserById(1));

        console.log("\nUSER BY EMAIL");
        console.log(await users.getUserByEmail("rahul@gmail.com"));

        // COURSES MANAGEMENT
        console.log("\nALL COURSES");
        console.log(await courses.getAllCourses());

        console.log("\nCOURSE BY ID");
        console.log(await courses.getCourseById(1));

        console.log("\nCOURSES BY STATUS");
        console.log(await courses.getCoursesByStatus("active"));

        // MODULES MANAGEMENT
        console.log("\nALL MODULES");
        console.log(await modules.getAllModules());

        console.log("\nMODULE BY ID");
        console.log(await modules.getModuleById(1));

        console.log("\nMODULES BY COURSE");
        console.log(await modules.getModulesByCourse(1));

        console.log("\nMAIN GOODBYE!");

    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

main();
