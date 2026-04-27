import { runLevel1 } from "./level1";
import { runLevel2 } from "./level2";
import { runLevel3 } from "./level3";

async function main(): Promise<void> {
  runLevel1();
  await runLevel2();
  runLevel3();

  console.log("  Виконання завершено.");
}

main();
