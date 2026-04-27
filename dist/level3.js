"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FullBinaryTree = void 0;
exports.runLevel3 = runLevel3;
const level1_1 = require("./level1");
const level2_1 = require("./level2");
class FullBinaryTree extends level2_1.SearchableBinaryTree {
    deleteFirstYearDormFemales() {
        let count = 0;
        const targets = this.searchFirstYearDormFemales().map((s) => s.studentId);
        for (const key of targets) {
            this.root = this._deleteByKey(this.root, key);
            count++;
        }
        return count;
    }
    _deleteByKey(node, key) {
        if (node === null)
            return null;
        if (key < node.data.studentId) {
            node.left = this._deleteByKey(node.left, key);
        }
        else if (key > node.data.studentId) {
            node.right = this._deleteByKey(node.right, key);
        }
        else {
            if (node.left === null && node.right === null)
                return null;
            if (node.left === null)
                return node.right;
            if (node.right === null)
                return node.left;
            const successor = this._findMin(node.right);
            node.data = successor.data;
            node.right = this._deleteByKey(node.right, successor.data.studentId);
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
    console.log("  РІВЕНЬ 3 — Видалення: студентки 1-го курсу у гуртожитку");
    const tree = new FullBinaryTree();
    const students = [
        new level1_1.Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"), // корінь
        new level1_1.Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"), // ліво
        new level1_1.Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"), // ✓ право, 1 нащадок
        new level1_1.Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"), // ліво-ліво
        new level1_1.Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"), // ✓ ліво-право, ЛИСТОК
        new level1_1.Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Квартира"), // право-ліво (2 курс)
        new level1_1.Student("Ткаченко", "Василь", 2, 20230060, "Чоловік", "Квартира"), // право-ліво-право
        new level1_1.Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"), // ✓ право-право, ЛИСТОК (дочірній від Бондар)
        new level1_1.Student("Савченко", "Андрій", 4, 20230025, "Чоловік", "Будинок"), // між 10 і 33
        new level1_1.Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"), // право-право-право (чоловік)
        new level1_1.Student("Остапенко", "Людмила", 1, 20230086, "Жінка", "Гуртожиток"), // ✓ лівий від 90
        new level1_1.Student("Іванченко", "Петро", 3, 20230095, "Чоловік", "Будинок"), // правий від 90
    ];
    console.log("\nЗаповнюємо дерево...");
    for (const s of students) {
        tree.insert(s);
        console.log(`   + [${s.studentId}] ${s.lastName.padEnd(12)} | курс ${s.course} | ${s.gender.padEnd(8)} | ${s.residence}`);
    }
    tree.printTable("Дерево ДО видалення (паралельний обхід)");
    console.log("\nКритерій видалення: стать=Жінка, курс=1, проживання=Гуртожиток");
    const candidates = tree.searchFirstYearDormFemales();
    if (candidates.length === 0) {
        console.log("Вузлів за критерієм не знайдено.");
    }
    else {
        (0, level1_1.printStudentTable)(candidates, `Вузли для видалення (${candidates.length} шт.)`);
    }
    console.log("\nВиконуємо видалення...");
    const deleted = tree.deleteFirstYearDormFemales();
    console.log(`Видалено вузлів: ${deleted}`);
    tree.printTable("Дерево ПІСЛЯ видалення (паралельний обхід)");
    const remaining = tree.searchFirstYearDormFemales();
    if (remaining.length === 0) {
        console.log("У дереві більше немає вузлів за критерієм.\n");
    }
    else {
        console.log(`Залишилось ${remaining.length} вузлів за критерієм — перевірте логіку видалення.`);
    }
}
