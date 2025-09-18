import { BaseEditor, Descendant } from "slate";
import { ReactEditor } from "slate-react";
import { HistoryEditor } from "slate-history";

export type CustomText = {
  text: string;
  bold?: boolean;
  italic?: boolean;
};

export type ParagraphElement = {
  type: "paragraph" | "heading" | "list-item" | "bulleted-list" | 'numbered-list';
  align?: "left" | "center" | "right";
  children: CustomText[];
}

export type CustomElement = ParagraphElement; 

declare module "slate" {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor & HistoryEditor
    Element: CustomElement;
    Text: CustomText;
  }
}

export type ResumeValue = Descendant[];