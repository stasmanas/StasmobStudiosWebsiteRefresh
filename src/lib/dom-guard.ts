/**
 * Google Translate (and some browser extensions) replace text nodes with their
 * own elements. React then tries to remove or insert nodes whose parent has
 * changed, which throws "Failed to execute 'removeChild' on 'Node'" and takes
 * the page down on navigation.
 *
 * The site is translated by its own language switcher, and index.html asks
 * Chrome not to translate it, but this guard keeps a third-party translator
 * from crashing the app if one is forced on the page anyway.
 */
export const installDomGuard = () => {
  if (typeof window === "undefined" || window.__enterDomGuard) return;
  window.__enterDomGuard = true;

  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      return child;
    }
    return removeChild.call(this, child) as T;
  };

  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    this: Node,
    newNode: T,
    referenceNode: Node | null,
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return insertBefore.call(this, newNode, null) as T;
    }
    return insertBefore.call(this, newNode, referenceNode) as T;
  };
};

declare global {
  interface Window {
    __enterDomGuard?: boolean;
  }
}
