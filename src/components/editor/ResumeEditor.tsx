"use client"

import React, { useMemo, useState, useCallback } from 'react'
import { createEditor, Descendant } from 'slate'
import { Slate, Editable, withReact } from 'slate-react'
import { withHistory } from 'slate-history'
import ToolbarButton from './ToolbarButton'
import { toggleMark, isMarkActive, isBlockActive, toggleBlock, toggleAlign } from './editorUtils'
import { AlignCenter, AlignLeft, AlignRight, Bold, Heading1, Italic, List } from 'lucide-react'

export default function ResumeEditor(){
  const editor = useMemo(() => withHistory(withReact(createEditor())), []);
  const [value, setValue] = useState<Descendant[]>([
    {type: "paragraph", children: [{ text: "Start typing your resume..."}]}
  ])
  
  const renderElement = useCallback((props: any) =>{
    const { attributes, children, element } = props;
    switch (element.type) {
      case "heading":
        return <h2 {...attributes} style={{ textAlign: element.align || 'left' }}>{children}</h2>
      case "bulleted-list":
        return <ul {...attributes} style={{ textAlign: element.align || 'left', listStyleType: "disc", marginLeft: "20px" }}>{children}</ul>
      case "numbered-list":
        return <ol {...attributes} style={{ textAlign: element.align || 'left', listStyleType: "decimal", marginLeft: "20px" }}>{children}</ol>
      case "list-item":
        return <li {...attributes}>{children}</li>
      default:
        return <p {...attributes} style={{ textAlign: element.align || 'left' }}>{children}</p>
    }
  }, [])

  const renderLeaf = useCallback((props: any) => {
    let { children } = props;
    if (props.leaf.bold) children = <strong>{children}</strong>
    if (props.leaf.italic) children = <em>{children}</em>
    return <span {...props.attributes}>{children}</span>
  }, []);

  return(
    <div className='w-full max-w-3xl mx-auto mt-6'>
      {/* Toolbar */}
      <div className='flex gap-2 border-b pb-2 mb-4 flex-wrap'>
        <ToolbarButton onClick={() => toggleMark(editor, "bold")} active={isMarkActive(editor, "bold")}>
          <Bold size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleMark(editor, "italic")} active={isMarkActive(editor, "italic")}>
          <Italic size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleBlock(editor, "heading")} active={isBlockActive(editor, "heading")}>
          <Heading1 size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleBlock(editor, "bulleted-list")} active={isBlockActive(editor, "bulleted-list")}>
          <List size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleBlock(editor, "numbered-list")} active={isBlockActive(editor, "numbered-list")}>
          <List size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleAlign(editor, "left")}>
          <AlignLeft size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleAlign(editor, "center")}>
          <AlignCenter size={18} />
        </ToolbarButton>
        <ToolbarButton onClick={() => toggleAlign(editor, "right")}>
          <AlignRight size={18} />
        </ToolbarButton>
      </div>

      {/* Editor */}

      <Slate editor={editor} initialValue={value} onValueChange={(newValue) => setValue(newValue)}>
        <Editable 
          renderElement={renderElement}
          renderLeaf={renderLeaf}
          placeholder='Start typing your resume'
          className='border p-4 rounded min-h-[300px] focus:outline-none' />
      </Slate>

      {/* Debug JSON output */}
      <pre className='mt-4 bg-gray-100 p-2 rounded text-black text-xs overflow-x-auto'>
        {JSON.stringify(value, null, 2)}
      </pre>
    </div>
  )
}