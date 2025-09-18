import { Editor, Element as SlateElement, Transforms, Text } from "slate";

export const isMarkActive = (editor: Editor, mark: string) => {
  const [match] = Editor.nodes(editor, {
    match: (n) => Text.isText(n) && (n as any)[mark] === true,
    universal: true,
  })
  return !!match;
}

export const toggleMark = (editor: Editor, mark: string) => {
  const active = isMarkActive(editor, mark)
  if (active){
    Editor.removeMark(editor, mark)
  } else {
    Editor.addMark(editor, mark, true)
  }
}

export const isBlockActive = (editor: Editor, type: string) => {
  const [match] = Editor.nodes(editor, {
    match: (n) => !Editor.isEditor && SlateElement.isElement(n) && (n as any).type === type,
  })
  return !!match
}

export const toggleBlock = (
  editor: Editor, 
  type: 'paragraph' | 'heading' | 'list-item' | 'bulleted-list' | 'numbered-list'
) => {
  const isActive = isBlockActive(editor, type)
  Transforms.unwrapNodes(editor, {
    match: (n) => 
      !Editor.isEditor(n) && 
      SlateElement.isElement(n) &&
      ["bulleted-list", "numbered-list"].includes((n as any).type), 
      split: true,
  })
  if (isActive){
    Transforms.setNodes(editor, { type: "paragraph" })
  } else if (type === "bulleted-list" || type === "numbered-list"){
    Transforms.setNodes(editor, { type: "list-item" })
    
    const block = { type, children: [] } as any;
    Transforms.wrapNodes(editor, block)
  } else {
    Transforms.setNodes(editor, {type})
  }
}

export const toggleAlign = ( editor: Editor, align: "left" | "center" | "right") => {
  Transforms.setNodes(editor, { align });
}