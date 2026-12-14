import type * as React from "react"

/** Saves the current DOM selection Range inside the contentEditable editor. */
export function saveEditorSelection(
  editor: HTMLElement | null,
  savedRangeRef: React.MutableRefObject<Range | null>
) {
  if (!editor) return
  const sel = window.getSelection()
  if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
    savedRangeRef.current = sel.getRangeAt(0).cloneRange()
  }
}

/** Restores a previously saved selection Range inside the editor. */
export function restoreEditorSelection(
  editor: HTMLElement | null,
  savedRangeRef: React.MutableRefObject<Range | null>
) {
  if (!savedRangeRef.current || !editor) return
  editor.focus()
  const sel = window.getSelection()
  if (sel) {
    sel.removeAllRanges()
    sel.addRange(savedRangeRef.current)
  }
}

/** Finds the closest ancestor node matching a predicate without escaping `root`. */
export function findEditorAncestor(
  node: Node | null,
  root: HTMLElement | null,
  predicate: (el: HTMLElement) => boolean
): HTMLElement | null {
  let curr = node
  while (curr && curr !== root) {
    if (curr instanceof HTMLElement && predicate(curr)) {
      return curr
    }
    curr = curr.parentNode
  }
  return null
}

/** Inserts an HTML snippet at the saved cursor position and optionally focuses a child selector. */
export function insertHtmlAtEditorCursor(
  editor: HTMLElement | null,
  savedRangeRef: React.MutableRefObject<Range | null>,
  html: string,
  selectInsideSelector?: string
) {
  if (!editor) return
  restoreEditorSelection(editor, savedRangeRef)

  const sel = window.getSelection()
  if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
    const range = sel.getRangeAt(0)
    range.deleteContents()

    const container = document.createElement("div")
    container.innerHTML = html

    const frag = document.createDocumentFragment()
    let node: ChildNode | null
    let firstEl: HTMLElement | null = null
    let lastNode: ChildNode | null = null
    while ((node = container.firstChild)) {
      if (!firstEl && node instanceof HTMLElement) {
        firstEl = node
      }
      lastNode = frag.appendChild(node)
    }

    const parentBlock =
      range.startContainer instanceof HTMLElement
        ? range.startContainer
        : range.startContainer.parentElement

    const isBlockLevel = /^(ul|ol|pre|div)$/i.test(firstEl?.tagName || "")
    const isParentEmpty =
      parentBlock &&
      parentBlock !== editor &&
      parentBlock.tagName === "P" &&
      (parentBlock.textContent?.replace(/\u200B/g, "").trim() || "") === ""

    if (isBlockLevel && isParentEmpty) {
      parentBlock.replaceWith(frag)
    } else {
      range.insertNode(frag)
    }

    editor.focus()

    const newRange = document.createRange()
    if (firstEl && selectInsideSelector) {
      const target = firstEl.querySelector(selectInsideSelector) || firstEl
      newRange.selectNodeContents(target)
      newRange.collapse(false)
      sel.removeAllRanges()
      sel.addRange(newRange)
      savedRangeRef.current = newRange.cloneRange()
    } else if (lastNode) {
      newRange.setStartAfter(lastNode)
      newRange.collapse(true)
      sel.removeAllRanges()
      sel.addRange(newRange)
      savedRangeRef.current = newRange.cloneRange()
    }
  } else {
    editor.innerHTML += html
  }
}

function exitEmptyListItem(li: HTMLElement, sel: Selection) {
  const listParent = li.parentElement
  const p = document.createElement("p")
  p.style.cssText = "margin-bottom: 0.5rem; min-height: 1.5rem;"
  p.innerHTML = "<br>"

  if (!listParent || listParent.children.length <= 1) {
    ;(listParent || li).replaceWith(p)
  } else if (li === listParent.lastElementChild) {
    li.remove()
    listParent.after(p)
  } else if (li === listParent.firstElementChild) {
    li.remove()
    listParent.before(p)
  } else {
    const nextList = listParent.cloneNode(false) as HTMLElement
    while (li.nextSibling) {
      nextList.appendChild(li.nextSibling)
    }
    li.remove()
    listParent.after(p)
    p.after(nextList)
  }

  const newRange = document.createRange()
  newRange.setStart(p, 0)
  newRange.collapse(true)
  sel.removeAllRanges()
  sel.addRange(newRange)
}

/** Handles Enter (new item / exit empty item) and Backspace on empty `<li>` items inside an editor. */
export function handleListKeyNavigation(
  e: React.KeyboardEvent<HTMLDivElement>,
  editor: HTMLElement | null,
  onAfterChange?: () => void
): boolean {
  if (!editor) return false
  const sel = window.getSelection()
  if (!sel || sel.rangeCount === 0) return false
  const range = sel.getRangeAt(0)

  const li = findEditorAncestor(range.startContainer, editor, (el) => el.tagName === "LI")
  if (!li || !editor.contains(li)) return false

  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault()
    const liText = li.textContent?.replace(/\u200B/g, "").trim() || ""

    if (liText === "") {
      exitEmptyListItem(li, sel)
      onAfterChange?.()
      return true
    }

    if (!range.collapsed) {
      range.deleteContents()
    }

    let trailingFrag: DocumentFragment | null = null
    try {
      const splitRange = range.cloneRange()
      splitRange.selectNodeContents(li)
      splitRange.setStart(range.endContainer, range.endOffset)
      trailingFrag = splitRange.extractContents()
    } catch {
      trailingFrag = null
    }

    const newLi = document.createElement("li")
    if (
      trailingFrag &&
      trailingFrag.textContent &&
      trailingFrag.textContent.replace(/\u200B/g, "").trim() !== ""
    ) {
      newLi.appendChild(trailingFrag)
    } else {
      newLi.innerHTML = "<br>"
    }

    li.after(newLi)

    const newRange = document.createRange()
    newRange.setStart(newLi, 0)
    newRange.collapse(true)
    sel.removeAllRanges()
    sel.addRange(newRange)
    onAfterChange?.()
    return true
  }

  if (e.key === "Backspace" && range.collapsed) {
    const liText = li.textContent?.replace(/\u200B/g, "").trim() || ""
    if (liText !== "") return false

    e.preventDefault()
    exitEmptyListItem(li, sel)
    onAfterChange?.()
    return true
  }

  return false
}
