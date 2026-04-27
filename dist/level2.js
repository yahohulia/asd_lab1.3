"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchableBinaryTree = void 0;
exports.runLevel2 = runLevel2;
const readline = __importStar(require("readline"));
const level1_1 = require("./level1");
class SearchableBinaryTree extends level1_1.BinaryTree {
    searchFirstYearDormFemales() {
        return this.searchBy((s) => s.gender === "Жінка" && s.course === 1 && s.residence === "Гуртожиток");
    }
    searchBy(predicate) {
        const result = [];
        this._searchRec(this.root, result, predicate);
        return result;
    }
    _searchRec(node, acc, predicate) {
        if (node === null)
            return;
        if (predicate(node.data))
            acc.push(node.data);
        this._searchRec(node.left, acc, predicate);
        this._searchRec(node.right, acc, predicate);
    }
}
exports.SearchableBinaryTree = SearchableBinaryTree;
function askQuestion(rl, question) {
    return new Promise((resolve) => rl.question(question, resolve));
}
async function runLevel2() {
    console.log("  РІВЕНЬ 2 — Пошук студентів за критерієм (введення з клавіатури)");
    const tree = new SearchableBinaryTree();
    const students = [
        new level1_1.Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"),
        new level1_1.Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"),
        new level1_1.Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"),
        new level1_1.Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"),
        new level1_1.Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"),
        new level1_1.Student("Ткаченко", "Василь", 2, 20230060, "Чоловік", "Квартира"),
        new level1_1.Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"),
        new level1_1.Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Гуртожиток"),
        new level1_1.Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"),
        new level1_1.Student("Остапенко", "Людмила", 1, 20230015, "Жінка", "Гуртожиток"),
    ];
    console.log("\nЗаповнюємо дерево...");
    for (const s of students) {
        tree.insert(s);
        console.log(` [${s.studentId}] ${s.lastName.padEnd(12)} | курс ${s.course} | ${s.gender.padEnd(8)} | ${s.residence}`);
    }
    tree.printTable("Повний вміст дерева (паралельний обхід)");
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    console.log("\n  Критерій пошуку: студентки 1-го курсу, що проживають у гуртожитку.");
    console.log("  Введіть параметри для підтвердження або натисніть Enter для значень за замовчуванням.\n");
    const genderInput = await askQuestion(rl, "  Стать (Жінка / Чоловік) [Жінка]: ");
    const courseInput = await askQuestion(rl, "  Курс (ціле число)        [1]:     ");
    const residenceInput = await askQuestion(rl, "  Проживання (Гуртожиток / Квартира / Будинок) [Гуртожиток]: ");
    rl.close();
    const gender = genderInput.trim() || "Жінка";
    const course = parseInt(courseInput.trim()) || 1;
    const residence = residenceInput.trim() || "Гуртожиток";
    console.log(`\nШукаємо: стать="${gender}", курс=${course}, проживання="${residence}"`);
    const found = tree.searchBy((s) => s.gender === gender && s.course === course && s.residence === residence);
    if (found.length === 0) {
        console.log("\nЗа заданим критерієм записів не знайдено.");
    }
    else {
        (0, level1_1.printStudentTable)(found, `Результат пошуку (знайдено: ${found.length} студ.)`);
    }
}
