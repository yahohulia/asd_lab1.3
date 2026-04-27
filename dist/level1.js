"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinaryTree = exports.TreeNode = exports.Student = void 0;
exports.printStudentTable = printStudentTable;
exports.runLevel1 = runLevel1;
class Student {
    constructor(lastName, firstName, course, studentId, gender, residence) {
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
        const node = new TreeNode(student);
        if (this.root === null) {
            this.root = node;
            return;
        }
        this._insertNode(this.root, node);
    }
    _insertNode(current, newNode) {
        if (newNode.data.studentId === current.data.studentId) {
            console.log(`Студент з id=${newNode.data.studentId} вже існує — пропущено.`);
            return;
        }
        if (newNode.data.studentId < current.data.studentId) {
            if (current.left === null)
                current.left = newNode;
            else
                this._insertNode(current.left, newNode);
        }
        else {
            if (current.right === null)
                current.right = newNode;
            else
                this._insertNode(current.right, newNode);
        }
    }
    levelOrderTraversal() {
        const result = [];
        if (this.root === null)
            return result;
        const queue = [this.root];
        while (queue.length > 0) {
            const node = queue.shift();
            result.push(node.data);
            if (node.left)
                queue.push(node.left);
            if (node.right)
                queue.push(node.right);
        }
        return result;
    }
    printTable(title = "Вміст дерева (паралельний обхід)") {
        const students = this.levelOrderTraversal();
        printStudentTable(students, title);
    }
}
exports.BinaryTree = BinaryTree;
function printStudentTable(students, title) {
    console.log(`\n${"═".repeat(90)}`);
    console.log(`  ${title}`);
    console.log("═".repeat(90));
    if (students.length === 0) {
        console.log("  (таблиця порожня)");
        console.log("═".repeat(90));
        return;
    }
    console.log("  " +
        pad("№ квитка", 10) +
        pad("Прізвище", 16) +
        pad("Ім'я", 14) +
        pad("Курс", 6) +
        pad("Стать", 10) +
        pad("Місце проживання", 18));
    for (const s of students) {
        console.log("  " +
            pad(String(s.studentId), 10) +
            pad(s.lastName, 16) +
            pad(s.firstName, 14) +
            pad(String(s.course), 6) +
            pad(s.gender, 10) +
            pad(s.residence, 18));
    }
}
function pad(str, width) {
    return str.length >= width
        ? str.slice(0, width - 1) + " "
        : str + " ".repeat(width - str.length);
}
function runLevel1() {
    console.log("  РІВЕНЬ 1 — Бінарне дерево, паралельний обхід");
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
