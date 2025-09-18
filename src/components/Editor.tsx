// "use client";
// import React, { useCallback, useMemo, useState } from "react";
// import { createEditor, Descendant } from "slate";
// import { Slate, Editable, withReact } from "slate-react";
// import { withHistory } from "slate-history";
// import { toggleMark } from "@/utils/slate";


// export default function ResumeEditor() {
//   const editor = useMemo(() => withHistory(withReact(createEditor())), []);
//   const [value, setValue] = useState<Descendant[]>([
//     {
//       type: "paragraph",
//       children: [{ text: "Start typing your resume here..." }],
//     },
//   ]);

//   const renderElement = useCallback((props: any) => {
//     switch (props.element.type) {
//       case "heading":
//         return <h2 {...props.attributes}>{props.children}</h2>;
//       case "list-item":
//         return <li {...props.attributes}>{props.children}</li>;
//       case "bulleted-list":
//         return <ul {...props.attributes}>{props.children}</ul>;
//       default:
//         return <p {...props.attributes}>{props.children}</p>;
//     }
//   }, []);

//   const renderLeaf = useCallback((props: any) => {
//     let { children } = props;
//     if (props.leaf.bold) children = <strong>{children}</strong>;
//     if (props.leaf.italic) children = <em>{children}</em>;
//     return <span {...props.attributes}>{children}</span>;
//   }, []);

//   return (
//     <div className="w-full max-w-3xl mx-auto mt-6">
//       {/* Toolbar */}
//       <div className="flex gap-2 border-b pb-2 mb-4">
//         <button
//           onMouseDown={(e) => {
//             e.preventDefault();
//             toggleMark(editor, "bold");
//           }}
//           className="p-2 rounded hover:bg-gray-100"
//         >
//           Bold
//         </button>
//         <button
//           onMouseDown={(e) => {
//             e.preventDefault();
//             toggleMark(editor, "italic");
//           }}
//           className="p-2 rounded hover:bg-gray-100"
//         >
//           Italic
//         </button>
//       </div>

//       {/* Editor */}
//       <Slate
//   editor={editor}
//   initialValue={value}
//   onValueChange={setValue}
// >
//         <Editable
//           renderElement={renderElement}
//           renderLeaf={renderLeaf}
//           placeholder="Start typing your resume..."
//           className="border p-4 rounded min-h-[300px] focus:outline-none"
//         />
//       </Slate>
//     </div>
//   );
// }


// src/types/slate.d.ts
// import { CustomEditor, CustomElement, CustomText } from "@/components/editor/types";

// declare module "slate" {
//   interface CustomTypes {
//     Editor: CustomEditor;
//     Element: CustomElement;
//     Text: CustomText;
//   }
// }



// src/components/editor/types.ts:
// import { BaseEditor } from "slate";
// import { ReactEditor } from "slate-react";
// import { HistoryEditor } from "slate-history";

// // Text nodes (marks)
// export type CustomText = {
//   text: string;
//   bold?: boolean;
//   italic?: boolean;
//   underline?: boolean;
// };

// // Elements (blocks)
// export type ParagraphElement = {
//   type: "paragraph";
//   align?: "left" | "center" | "right";
//   children: CustomText[];
// };

// export type HeadingElement = {
//   type: "heading";
//   level?: 1 | 2 | 3;
//   align?: "left" | "center" | "right";
//   children: CustomText[];
// };

// export type ListItemElement = {
//   type: "list-item";
//   children: CustomText[];
// };

// export type BulletedListElement = {
//   type: "bulleted-list";
//   children: ListItemElement[];
// };

// export type CustomElement =
//   | ParagraphElement
//   | HeadingElement
//   | ListItemElement
//   | BulletedListElement;

// // Editor type
// export type CustomEditor = BaseEditor & ReactEditor & HistoryEditor;
