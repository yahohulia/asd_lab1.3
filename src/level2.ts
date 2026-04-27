import * as readline from "readline";
import { BinaryTree, Student, TreeNode, printStudentTable } from "./level1";

export class SearchableBinaryTree extends BinaryTree {
  searchFirstYearDormFemales(): Student[] {
    return this.searchBy(
      (s) =>
        s.gender === "Жінка" && s.course === 1 && s.residence === "Гуртожиток",
    );
  }

  searchBy(predicate: (s: Student) => boolean): Student[] {
    const result: Student[] = [];
    this._searchRec(this.root, result, predicate);
    return result;
  }

  private _searchRec(
    node: TreeNode | null,
    acc: Student[],
    predicate: (s: Student) => boolean,
  ): void {
    if (node === null) return;
    if (predicate(node.data)) acc.push(node.data);
    this._searchRec(node.left, acc, predicate);
    this._searchRec(node.right, acc, predicate);
  }
}

function askQuestion(
  rl: readline.Interface,
  question: string,
): Promise<string> {
  return new Promise((resolve) => rl.question(question, resolve));
}

export async function runLevel2(): Promise<void> {
  console.log(
    "  РІВЕНЬ 2 — Пошук студентів за критерієм (введення з клавіатури)",
  );

  const tree = new SearchableBinaryTree();

  const students: Student[] = [
    new Student("Мельник", "Олег", 2, 20230045, "Чоловік", "Гуртожиток"),
    new Student("Коваль", "Ірина", 1, 20230010, "Жінка", "Квартира"),
    new Student("Бондар", "Марія", 1, 20230071, "Жінка", "Гуртожиток"),
    new Student("Шевченко", "Дмитро", 3, 20230005, "Чоловік", "Будинок"),
    new Student("Лисенко", "Олена", 1, 20230033, "Жінка", "Гуртожиток"),
    new Student("Ткаченко", "Василь", 2, 20230060, "Чоловік", "Квартира"),
    new Student("Гриценко", "Наталія", 1, 20230082, "Жінка", "Гуртожиток"),
    new Student("Поліщук", "Тетяна", 2, 20230055, "Жінка", "Гуртожиток"),
    new Student("Кравченко", "Максим", 1, 20230090, "Чоловік", "Гуртожиток"),
    new Student("Остапенко", "Людмила", 1, 20230015, "Жінка", "Гуртожиток"),
  ];

  console.log("\nЗаповнюємо дерево...");
  for (const s of students) {
    tree.insert(s);
    console.log(
      ` [${s.studentId}] ${s.lastName.padEnd(12)} | курс ${s.course} | ${s.gender.padEnd(8)} | ${s.residence}`,
    );
  }

  tree.printTable("Повний вміст дерева (паралельний обхід)");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(
    "\n  Критерій пошуку: студентки 1-го курсу, що проживають у гуртожитку.",
  );
  console.log(
    "  Введіть параметри для підтвердження або натисніть Enter для значень за замовчуванням.\n",
  );

  const genderInput = await askQuestion(
    rl,
    "  Стать (Жінка / Чоловік) [Жінка]: ",
  );
  const courseInput = await askQuestion(
    rl,
    "  Курс (ціле число)        [1]:     ",
  );
  const residenceInput = await askQuestion(
    rl,
    "  Проживання (Гуртожиток / Квартира / Будинок) [Гуртожиток]: ",
  );

  rl.close();

  const gender: string = genderInput.trim() || "Жінка";
  const course: number = parseInt(courseInput.trim()) || 1;
  const residence: string = residenceInput.trim() || "Гуртожиток";

  console.log(
    `\nШукаємо: стать="${gender}", курс=${course}, проживання="${residence}"`,
  );

  const found = tree.searchBy(
    (s) =>
      s.gender === gender && s.course === course && s.residence === residence,
  );

  if (found.length === 0) {
    console.log("\nЗа заданим критерієм записів не знайдено.");
  } else {
    printStudentTable(
      found,
      `Результат пошуку (знайдено: ${found.length} студ.)`,
    );
  }
}
