"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printStudentsTable = printStudentsTable;
const student_1 = require("./student");
function printStudentsTable(title, students) {
    console.log("\n" + title);
    if (students.length === 0) {
        console.log("(порожньо)");
        return;
    }
    const rows = students.map((s) => ({
        "Прізвище": s.lastName,
        "Ім'я": s.firstName,
        "Курс": s.course,
        "№ квитка": s.ticket,
        "Стать": (0, student_1.formatGender)(s.gender),
        "Місце проживання": (0, student_1.formatResidence)(s.residence),
    }));
    console.table(rows);
}
//# sourceMappingURL=print.js.map