/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
        // value -> index in inorder, for O(1) lookup
    const idx = new Map();
    inorder.forEach((v, i) => idx.set(v, i));

    let preIdx = 0;

    function build(left, right) {
        if (left > right) return null;

        const rootVal = preorder[preIdx++];
        const root = new TreeNode(rootVal);
        const mid = idx.get(rootVal);

        root.left = build(left, mid - 1);   // must build left first
        root.right = build(mid + 1, right);

        return root;
    }

    return build(0, inorder.length - 1);
};