import { Student, TreeNode, printStudentTable } from "./level1";
import { SearchableBinaryTree } from "./level2";

export class FullBinaryTree extends SearchableBinaryTree {
  deleteFirstYearDormFemales(): number {
    let count = 0;
    const targets = this.searchFirstYearDormFemales().map((s) => s.studentId);
    for (const key of targets) {
      this.root = this._deleteByKey(this.root, key);
      count++;
    }
    return count;
  }

  private _deleteByKey(node: TreeNode | null, key: number): TreeNode | null {
    if (node === null) return null;

    if (key < node.data.studentId) {
      node.left = this._deleteByKey(node.left, key);
    } else if (key > node.data.studentId) {
      node.right = this._deleteByKey(node.right, key);
    } else {
      if (node.left === null && node.right === null) return null;

      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      const successor = this._findMin(node.right);
      node.data = successor.data;
      node.right = this._deleteByKey(node.right, successor.data.studentId);
    }
    return node;
  }

  private _findMin(node: TreeNode): TreeNode {
    while (node.left !== null) node = node.left;
    return node;
  }
}

export function runLevel3(): void {
  console.log("  РІВЕНЬ 3 — Видалення: студентки 1-го курсу у гуртожитку");

  const tree = new FullBinaryTree();

  const students: Student[] = [
    new Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"), // корінь
    new Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"), // ліво
    new Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"), // ✓ право, 1 нащадок
    new Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"), // ліво-ліво
    new Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"), // ✓ ліво-право, ЛИСТОК
    new Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Квартира"), // право-ліво (2 курс)
    new Student("Ткаченко", "Василь", 2, 20230060, "Чоловік", "Квартира"), // право-ліво-право
    new Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"), // ✓ право-право, ЛИСТОК (дочірній від Бондар)
    new Student("Савченко", "Андрій", 4, 20230025, "Чоловік", "Будинок"), // між 10 і 33
    new Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"), // право-право-право (чоловік)
    new Student("Остапенко", "Людмила", 1, 20230086, "Жінка", "Гуртожиток"), // ✓ лівий від 90
    new Student("Іванченко", "Петро", 3, 20230095, "Чоловік", "Будинок"), // правий від 90
  ];

  console.log("\nЗаповнюємо дерево...");
  for (const s of students) {
    tree.insert(s);
    console.log(
      `   + [${s.studentId}] ${s.lastName.padEnd(12)} | курс ${s.course} | ${s.gender.padEnd(8)} | ${s.residence}`,
    );
  }

  tree.printTable("Дерево ДО видалення (паралельний обхід)");

  console.log(
    "\nКритерій видалення: стать=Жінка, курс=1, проживання=Гуртожиток",
  );
  const candidates = tree.searchFirstYearDormFemales();
  if (candidates.length === 0) {
    console.log("Вузлів за критерієм не знайдено.");
  } else {
    printStudentTable(
      candidates,
      `Вузли для видалення (${candidates.length} шт.)`,
    );
  }

  console.log("\nВиконуємо видалення...");
  const deleted = tree.deleteFirstYearDormFemales();
  console.log(`Видалено вузлів: ${deleted}`);

  tree.printTable("Дерево ПІСЛЯ видалення (паралельний обхід)");

  const remaining = tree.searchFirstYearDormFemales();
  if (remaining.length === 0) {
    console.log("У дереві більше немає вузлів за критерієм.\n");
  } else {
    console.log(
      `Залишилось ${remaining.length} вузлів за критерієм — перевірте логіку видалення.`,
    );
  }
}
