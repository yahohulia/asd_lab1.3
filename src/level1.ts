export type Gender = "Чоловік" | "Жінка";
export type Residence = "Гуртожиток" | "Квартира" | "Будинок";

export class Student {
  lastName: string;
  firstName: string;
  course: number;
  studentId: number;
  gender: Gender;
  residence: Residence;

  constructor(
    lastName: string,
    firstName: string,
    course: number,
    studentId: number,
    gender: Gender,
    residence: Residence,
  ) {
    this.lastName = lastName;
    this.firstName = firstName;
    this.course = course;
    this.studentId = studentId;
    this.gender = gender;
    this.residence = residence;
  }
}

export class TreeNode {
  data: Student;
  left: TreeNode | null = null;
  right: TreeNode | null = null;

  constructor(data: Student) {
    this.data = data;
  }
}

export class BinaryTree {
  protected root: TreeNode | null = null;

  insert(student: Student): void {
    const node = new TreeNode(student);
    if (this.root === null) {
      this.root = node;
      return;
    }
    this._insertNode(this.root, node);
  }

  private _insertNode(current: TreeNode, newNode: TreeNode): void {
    if (newNode.data.studentId === current.data.studentId) {
      console.log(
        `Студент з id=${newNode.data.studentId} вже існує — пропущено.`,
      );
      return;
    }
    if (newNode.data.studentId < current.data.studentId) {
      if (current.left === null) current.left = newNode;
      else this._insertNode(current.left, newNode);
    } else {
      if (current.right === null) current.right = newNode;
      else this._insertNode(current.right, newNode);
    }
  }

  levelOrderTraversal(): Student[] {
    const result: Student[] = [];
    if (this.root === null) return result;

    const queue: TreeNode[] = [this.root];
    while (queue.length > 0) {
      const node = queue.shift()!;
      result.push(node.data);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    return result;
  }

  printTable(title = "Вміст дерева (паралельний обхід)"): void {
    const students = this.levelOrderTraversal();
    printStudentTable(students, title);
  }
}

export function printStudentTable(students: Student[], title: string): void {
  console.log(`\n${"═".repeat(90)}`);
  console.log(`  ${title}`);
  console.log("═".repeat(90));

  if (students.length === 0) {
    console.log("  (таблиця порожня)");
    console.log("═".repeat(90));
    return;
  }

  console.log(
    "  " +
      pad("№ квитка", 10) +
      pad("Прізвище", 16) +
      pad("Ім'я", 14) +
      pad("Курс", 6) +
      pad("Стать", 10) +
      pad("Місце проживання", 18),
  );

  for (const s of students) {
    console.log(
      "  " +
        pad(String(s.studentId), 10) +
        pad(s.lastName, 16) +
        pad(s.firstName, 14) +
        pad(String(s.course), 6) +
        pad(s.gender, 10) +
        pad(s.residence, 18),
    );
  }
}

function pad(str: string, width: number): string {
  return str.length >= width
    ? str.slice(0, width - 1) + " "
    : str + " ".repeat(width - str.length);
}

export function runLevel1(): void {
  console.log("  РІВЕНЬ 1 — Бінарне дерево, паралельний обхід");

  const tree = new BinaryTree();

  const students: Student[] = [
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
