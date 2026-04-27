"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatGender = formatGender;
exports.formatResidence = formatResidence;
exports.residenceIsDorm = residenceIsDorm;
function formatGender(g) {
    return g === "F" ? "Ж" : "Ч";
}
function formatResidence(r) {
    switch (r) {
        case "dorm":
            return "Гуртожиток";
        case "rent":
            return "Оренда";
        case "home":
            return "Дім";
    }
}
function residenceIsDorm(r) {
    return r === "dorm";
}
//# sourceMappingURL=student.js.map