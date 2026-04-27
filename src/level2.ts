import { BinaryTree, Student, TreeNode, printStudentTable } from "./level1";

export class SearchableBinaryTree extends BinaryTree {
  searchFirstYearDormFemales(): Student[] {
    const result: Student[] = [];
    this._searchAll(
      this.root,
      result,
      (s) =>
        s.gender === "Жінка" && s.course === 1 && s.residence === "Гуртожиток",
    );
    return result;
  }

  searchBy(predicate: (s: Student) => boolean): Student[] {
    const result: Student[] = [];
    this._searchAll(this.root, result, predicate);
    return result;
  }

  private _searchAll(
    node: TreeNode | null,
    acc: Student[],
    predicate: (s: Student) => boolean,
  ): void {
    if (node === null) return;
    if (predicate(node.data)) acc.push(node.data);
    this._searchAll(node.left, acc, predicate);
    this._searchAll(node.right, acc, predicate);
  }
}

export function runLevel2(): void {
  console.log("  РІВЕНЬ 2 — Пошук: студентки 1-го курсу у гуртожитку");

  const tree = new SearchableBinaryTree();

  const students: Student[] = [
    new Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"),
    new Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"), // ← 1 курс, жінка, але не гуртожиток
    new Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"), // ✓
    new Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"),
    new Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"), // ✓
    new Student("Ткаченко", "Василь", 2, 20230060, "Чоловік", "Квартира"),
    new Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"), // ✓
    new Student("Савченко", "Андрій", 4, 20230025, "Чоловік", "Будинок"),
    new Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Квартира"), // ← жінка, гуртожиток, але 2 курс
    new Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"), // ← 1 курс, гуртожиток, але чоловік
    new Student("Остапенко", "Людмила", 1, 20230015, "Жінка", "Гуртожиток"), // ✓
  ];

  console.log("\nЗаповнюємо дерево...");
  for (const s of students) {
    tree.insert(s);
    console.log(
      `   + [${s.studentId}] ${s.lastName} ${s.firstName} | курс ${s.course} | ${s.gender} | ${s.residence}`,
    );
  }

  tree.printTable("Повний вміст дерева (паралельний обхід)");

  console.log("\nКритерій пошуку: стать=Жінка, курс=1, проживання=Гуртожиток");
  const found = tree.searchFirstYearDormFemales();

  if (found.length === 0) {
    console.log("\nЗа заданим критерієм записів не знайдено.");
  } else {
    printStudentTable(
      found,
      `Результат пошуку (знайдено: ${found.length} студенток)`,
    );
  }
}
