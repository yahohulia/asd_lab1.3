import { Student } from "./student";
export declare class TreeNode {
    readonly data: Student;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(data: Student);
    get key(): number;
}
export declare class BinarySearchTree {
    root: TreeNode | null;
    insert(student: Student): boolean;
    /** "Паралельний" обхід: обхід у ширину (level-order / BFS). */
    traverseParallel(): Student[];
    findByPredicate(predicate: (s: Student) => boolean): Student[];
    deleteByPredicate(predicate: (s: Student) => boolean): number;
    deleteByKey(key: number): boolean;
    containsKey(key: number): boolean;
    private deleteNode;
    private minNode;
}
//# sourceMappingURL=binaryTree.d.ts.map