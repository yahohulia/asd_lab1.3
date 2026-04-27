"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinarySearchTree = exports.TreeNode = void 0;
class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
    get key() {
        return this.data.ticket;
    }
}
exports.TreeNode = TreeNode;
class BinarySearchTree {
    constructor() {
        this.root = null;
    }
    insert(student) {
        if (!this.root) {
            this.root = new TreeNode(student);
            return true;
        }
        let cur = this.root;
        while (cur) {
            if (student.ticket === cur.key)
                return false; // unique key
            if (student.ticket < cur.key) {
                if (!cur.left) {
                    cur.left = new TreeNode(student);
                    return true;
                }
                cur = cur.left;
            }
            else {
                if (!cur.right) {
                    cur.right = new TreeNode(student);
                    return true;
                }
                cur = cur.right;
            }
        }
        return false;
    }
    /** "Паралельний" обхід: обхід у ширину (level-order / BFS). */
    traverseParallel() {
        const result = [];
        if (!this.root)
            return result;
        const q = [this.root];
        while (q.length) {
            const node = q.shift();
            result.push(node.data);
            if (node.left)
                q.push(node.left);
            if (node.right)
                q.push(node.right);
        }
        return result;
    }
    findByPredicate(predicate) {
        const out = [];
        for (const s of this.traverseParallel()) {
            if (predicate(s))
                out.push(s);
        }
        return out;
    }
    deleteByPredicate(predicate) {
        const keysToDelete = this.findByPredicate(predicate).map((s) => s.ticket);
        let deleted = 0;
        for (const key of keysToDelete) {
            if (this.deleteByKey(key))
                deleted++;
        }
        return deleted;
    }
    deleteByKey(key) {
        const before = this.root;
        this.root = this.deleteNode(this.root, key);
        return before !== this.root || this.containsKey(key) === false;
    }
    containsKey(key) {
        let cur = this.root;
        while (cur) {
            if (key === cur.key)
                return true;
            cur = key < cur.key ? cur.left : cur.right;
        }
        return false;
    }
    deleteNode(node, key) {
        if (!node)
            return null;
        if (key < node.key) {
            node.left = this.deleteNode(node.left, key);
            return node;
        }
        if (key > node.key) {
            node.right = this.deleteNode(node.right, key);
            return node;
        }
        // node.key === key
        if (!node.left && !node.right)
            return null;
        if (!node.left)
            return node.right;
        if (!node.right)
            return node.left;
        // two children: replace with inorder successor (min in right subtree)
        const successor = this.minNode(node.right);
        const replacement = new TreeNode(successor.data);
        replacement.left = node.left;
        replacement.right = this.deleteNode(node.right, successor.key);
        return replacement;
    }
    minNode(node) {
        let cur = node;
        while (cur.left)
            cur = cur.left;
        return cur;
    }
}
exports.BinarySearchTree = BinarySearchTree;
//# sourceMappingURL=binaryTree.js.map