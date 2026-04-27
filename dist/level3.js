"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runLevel3 = exports.FullBinaryTree = void 0;
const level1_1 = require("./level1");
const level2_1 = require("./level2");
class FullBinaryTree extends level2_1.SearchableBinaryTree {
    deleteFirstYearDormFemales() {
        const targets = this.searchFirstYearDormFemales().map((s) => s.studentId);
        for (const key of targets) {
            this.root = this._deleteRec(this.root, key);
        }
        return targets.length;
    }
    _deleteRec(node, key) {
        if (node === null)
            return null;
        if (key < node.data.studentId) {
            node.left = this._deleteRec(node.left, key);
        }
        else if (key > node.data.studentId) {
            node.right = this._deleteRec(node.right, key);
        }
        else {
            if (node.left === null && node.right === null) {
                console.log(` [${node.data.studentId}] ${node.data.lastName} — ЛИСТОК (немає нащадків)`);
                return null;
            }
            if (node.left === null) {
                console.log(` [${node.data.studentId}] ${node.data.lastName} — ОДИН нащадок (правий)`);
                return node.right;
            }
            if (node.right === null) {
                console.log(` [${node.data.studentId}] ${node.data.lastName} — ОДИН нащадок (лівий)`);
                return node.left;
            }
            const successor = this._findMin(node.right);
            console.log(` [${node.data.studentId}] ${node.data.lastName} — ДВА нащадки` +
                ` → замінено successor [${successor.data.studentId}] ${successor.data.lastName}`);
            node.data = successor.data;
            node.right = this._deleteRec(node.right, successor.data.studentId);
        }
        return node;
    }
    _findMin(node) {
        while (node.left !== null)
            node = node.left;
        return node;
    }
}
exports.FullBinaryTree = FullBinaryTree;
function runLevel3() {
    console.log("  РІВЕНЬ 3 — Видалення студентів за критерієм (всі варіанти вузлів)");
    const tree = new FullBinaryTree();
    const students = [
        new level1_1.Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"),
        new level1_1.Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"),
        new level1_1.Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"),
        new level1_1.Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"),
        new level1_1.Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"),
        new level1_1.Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Квартира"),
        new level1_1.Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"),
        new level1_1.Student("Савченко", "Андрій", 4, 20230025, "Чоловік", "Будинок"),
        new level1_1.Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"),
        new level1_1.Student("Остапенко", "Людмила", 1, 20230086, "Жінка", "Гуртожиток"),
        new level1_1.Student("Іванченко", "Петро", 3, 20230095, "Чоловік", "Будинок"),
        new level1_1.Student("Захаренко", "Софія", 1, 20230083, "Жінка", "Гуртожиток"),
        new level1_1.Student("Яценко", "Роман", 2, 20230088, "Чоловік", "Квартира"),
    ];
    console.log("\nЗаповнюємо дерево...");
    for (const s of students) {
        tree.insert(s);
        console.log(`[${s.studentId}] ${s.lastName.padEnd(12)} | курс ${s.course} | ${s.gender.padEnd(8)} | ${s.residence}`);
    }
    tree.printTable("Дерево ДО видалення (паралельний обхід)");
    const candidates = tree.searchFirstYearDormFemales();
    if (candidates.length === 0) {
        console.log("Вузлів за критерієм не знайдено.");
        return;
    }
    (0, level1_1.printStudentTable)(candidates, `Вузли для видалення (${candidates.length} шт.)`);
    console.log("\nВиконуємо видалення (стать=Жінка, курс=1, проживання=Гуртожиток)...");
    const deleted = tree.deleteFirstYearDormFemales();
    console.log(`\nВидалено вузлів: ${deleted}`);
    tree.printTable("Дерево ПІСЛЯ видалення (паралельний обхід)");
    const remaining = tree.searchFirstYearDormFemales();
    if (remaining.length === 0) {
        console.log("Вузлів за критерієм більше немає.\n");
    }
    else {
        console.log(`Залишилось ${remaining.length} вузлів — перевірте логіку видалення.`);
    }
}
exports.runLevel3 = runLevel3;
