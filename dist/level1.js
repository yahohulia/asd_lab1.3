"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runLevel1 = exports.col = exports.printStudentTable = exports.BinaryTree = exports.TreeNode = exports.Student = void 0;
class Student {
    constructor(lastName, firstName, course, studentId, gender, residence) {
        if (studentId < 0)
            throw new RangeError("studentId має бути невід'ємним числом");
        this.lastName = lastName;
        this.firstName = firstName;
        this.course = course;
        this.studentId = studentId;
        this.gender = gender;
        this.residence = residence;
    }
}
exports.Student = Student;
class TreeNode {
    constructor(data) {
        this.left = null;
        this.right = null;
        this.data = data;
    }
}
exports.TreeNode = TreeNode;
class BinaryTree {
    constructor() {
        this.root = null;
    }
    insert(student) {
        this.root = this._insertRec(this.root, student);
    }
    _insertRec(node, student) {
        if (node === null)
            return new TreeNode(student);
        if (student.studentId === node.data.studentId) {
            console.log(`Студент з id=${student.studentId} вже існує — пропущено.`);
            return node;
        }
        if (student.studentId < node.data.studentId) {
            node.left = this._insertRec(node.left, student);
        }
        else {
            node.right = this._insertRec(node.right, student);
        }
        return node;
    }
    levelOrderTraversal() {
        const result = [];
        const height = this._height(this.root);
        for (let level = 0; level <= height; level++) {
            this._collectLevel(this.root, level, result);
        }
        return result;
    }
    _collectLevel(node, level, acc) {
        if (node === null)
            return;
        if (level === 0) {
            acc.push(node.data);
            return;
        }
        this._collectLevel(node.left, level - 1, acc);
        this._collectLevel(node.right, level - 1, acc);
    }
    _height(node) {
        if (node === null)
            return -1;
        return 1 + Math.max(this._height(node.left), this._height(node.right));
    }
    printTable(title = "Вміст дерева (паралельний обхід)") {
        printStudentTable(this.levelOrderTraversal(), title);
    }
}
exports.BinaryTree = BinaryTree;
function printStudentTable(students, title) {
    const LINE = "═".repeat(92);
    console.log(`\n${LINE}`);
    console.log(`  ${title}`);
    console.log(LINE);
    if (students.length === 0) {
        console.log("  (таблиця порожня)");
        console.log(LINE);
        return;
    }
    console.log("  " +
        col("№ квитка", 10) +
        col("Прізвище", 16) +
        col("Ім'я", 14) +
        col("Курс", 6) +
        col("Стать", 10) +
        col("Місце проживання", 20));
    for (const s of students) {
        console.log("  " +
            col(String(s.studentId), 10) +
            col(s.lastName, 16) +
            col(s.firstName, 14) +
            col(String(s.course), 6) +
            col(s.gender, 10) +
            col(s.residence, 20));
    }
    console.log(LINE);
}
exports.printStudentTable = printStudentTable;
function col(str, width) {
    return str.length >= width
        ? str.slice(0, width - 1) + " "
        : str + " ".repeat(width - str.length);
}
exports.col = col;
function runLevel1() {
    console.log("  РІВЕНЬ 1 — Бінарне дерево студентів, паралельний обхід");
    const tree = new BinaryTree();
    const students = [
        new Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"),
        new Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"),
        new Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"),
        new Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"),
        new Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"),
        new Student("Ткаченко", "Василь", 2, 20230060, "Чоловік", "Квартира"),
        new Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"),
        new Student("Савченко", "Андрій", 4, 20230025, "Чоловік", "Будинок"),
        new Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Квартира"),
        new Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"),
    ];
    console.log("\nДодаємо студентів до дерева...");
    for (const s of students) {
        tree.insert(s);
        console.log(`[${s.studentId}] ${s.lastName} ${s.firstName}`);
    }
    console.log("\nСпроба додати дублікат (id=20230045):");
    tree.insert(new Student("Дубль", "Тест", 1, 20230045, "Чоловік", "Квартира"));
    tree.printTable();
}
exports.runLevel1 = runLevel1;
