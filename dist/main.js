"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const level1_1 = require("./level1");
const level2_1 = require("./level2");
const level3_1 = require("./level3");
async function main() {
    (0, level1_1.runLevel1)();
    await (0, level2_1.runLevel2)();
    (0, level3_1.runLevel3)();
    console.log("  Виконання завершено.");
}
main();
