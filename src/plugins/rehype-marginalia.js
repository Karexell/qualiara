/**
 * rehype-marginalia
 *
 * Relocates GFM footnote definitions into inline right-margin asides.
 * Markdown footnotes normally render as a trailing <section class="footnotes">;
 * this plugin splices each definition next to its in-text reference instead,
 * so the CSS grid can place them in the reading gutter on desktop.
 *
 * Notes on GFM output (remark-gfm 4):
 *  - ids are prefixed with `user-content-` (e.g. #user-content-fn-1)
 *  - references are <sup><a href="#user-content-fn-1" data-footnote-ref>1</a></sup>
 *  - definitions are <li id="user-content-fn-1">
 *
 * Asides are inserted AFTER the top-level block containing the reference, so
 * they become direct children of the article grid and land in column 2.
 *
 * @param {object} tree - The rehype HAST tree.
 */
export default function rehypeMarginalia() {
  return (tree) => {
    if (!tree || tree.type !== 'root' || !Array.isArray(tree.children)) return;

    const classList = (node) => {
      const className = node?.properties?.className;
      return Array.isArray(className) ? className : [];
    };
    const isFnId = (id) => /^.*fn-\d+$/.test(id);
    const isFnHref = (href) => typeof href === 'string' && /^#.*fn-\d+$/.test(href);

    // 1. Locate the trailing footnotes section.
    let section = null;
    for (let i = 0; i < tree.children.length; i++) {
      const child = tree.children[i];
      if (
        child.type === 'element' &&
        child.tagName === 'section' &&
        classList(child).includes('footnotes')
      ) {
        section = child;
        break;
      }
    }
    if (section === null) return;

    // 2. Collect definitions: <li id="*fn-N"> … </li>
    const definitions = new Map();
    const collect = (node) => {
      if (!node.children) return;
      for (const child of node.children) {
        if (
          child.type === 'element' &&
          child.tagName === 'li' &&
          typeof child.properties?.id === 'string' &&
          isFnId(child.properties.id)
        ) {
          definitions.set(child.properties.id, cloneWithoutBackrefs(child.children));
        }
        collect(child);
      }
    };
    collect(section);

    // No usable definitions — leave the source document untouched.
    if (definitions.size === 0) return;

    // 3. Collect insertions. `block` tracks the top-level ancestor so the
    //    aside becomes a sibling of the paragraph, not a child of it.
    const insertions = [];
    const findRefs = (node, parent, block) => {
      if (!node.children) return;
      for (const child of node.children) {
        const childBlock =
          parent === null ? child : block; // `child` is a top-level block when parent is the root
        if (
          child.type === 'element' &&
          child.tagName === 'a' &&
          isFnHref(child.properties?.href)
        ) {
          const id = child.properties.href.slice(1);
          const match = id.match(/fn-(\d+)$/);
          const roman = match ? toRoman(Number(match[1])) : null;
          if (roman) {
            child.children = [{ type: 'text', value: roman }];
          }
          if (definitions.has(id)) {
            const idx = tree.children.indexOf(block);
            if (idx !== -1) {
              insertions.push({ host: tree, index: idx, id, roman });
            }
          }
        }
        findRefs(child, node, childBlock);
      }
    };
    findRefs(tree, null, null);

    // Apply in document order. Every splice shifts the indices of all later
    // original blocks, so the offset accumulates across insertions rather
    // than resetting per block; sorted order keeps same-block notes stacking
    // in document order.
    insertions.sort((a, b) => a.index - b.index);
    let offset = 0;
    for (const { host, index, id, roman } of insertions) {
      const asideChildren = prependRomanIndex(definitions.get(id), roman);
      host.children.splice(index + 1 + offset, 0, {
        type: 'element',
        tagName: 'aside',
        properties: { className: ['marginalia'], id: `marg-${id}` },
        children: asideChildren,
      });
      offset += 1;
    }

    // 4. Remove the original footnotes section (by identity — indexes shifted).
    const secIdx = tree.children.indexOf(section);
    if (secIdx !== -1) tree.children.splice(secIdx, 1);
  };
}

const ROMAN_NUMERALS = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

function toRoman(value) {
  let remaining = Math.floor(value);
  if (!Number.isFinite(remaining) || remaining <= 0) return String(value);
  let out = '';
  for (const [n, sym] of ROMAN_NUMERALS) {
    while (remaining >= n) {
      out += sym;
      remaining -= n;
    }
  }
  return out;
}

function prependRomanIndex(children, roman) {
  if (!roman || !Array.isArray(children)) return children;
  const marker = {
    type: 'element',
    tagName: 'span',
    properties: { className: ['marginalia-index'] },
    children: [{ type: 'text', value: `${roman}.` }],
  };
  const next = children.map((child) => ({ ...child }));
  const firstParagraphIdx = next.findIndex(
    (child) => child.type === 'element' && child.tagName === 'p',
  );
  if (firstParagraphIdx !== -1) {
    const p = next[firstParagraphIdx];
    next[firstParagraphIdx] = {
      ...p,
      children: [marker, ...(p.children ?? [])],
    };
    return next;
  }
  return [marker, ...next];
}

function cloneWithoutBackrefs(children) {
  return children
    .filter((child) => {
      const isBackref =
        child.type === 'element' &&
        child.tagName === 'a' &&
        (classListOn(child).includes('footnote-backref') ||
          classListOn(child).includes('data-footnote-backref'));
      return !isBackref;
    })
    .map((child) => {
      if (child.type === 'element' && Array.isArray(child.children)) {
        return { ...child, children: cloneWithoutBackrefs(child.children) };
      }
      return child;
    });
}

function classListOn(node) {
  const className = node?.properties?.className;
  return Array.isArray(className) ? className : [];
}
