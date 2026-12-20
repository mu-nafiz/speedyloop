"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import CodeBlock from "@tiptap/extension-code-block";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Placeholder from "@tiptap/extension-placeholder";
import { MediaPickerModal } from "./MediaPickerModal";
import {
  Bold,
  Code,
  FileCode2,
  Heading1,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { TipTapDoc } from "@/types/cms";

export function TipTapEditor({
  value,
  onChange,
}: {
  value: TipTapDoc;
  onChange: (doc: TipTapDoc) => void;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        horizontalRule: false,
      }),
      CodeBlock,
      HorizontalRule,
      LinkExtension.configure({
        openOnClick: false,
      }),
      ImageExtension,
      Placeholder.configure({
        placeholder: "Write your article content here...",
      }),
    ],
    content: value,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getJSON() as TipTapDoc);
    },
  });

  if (!editor) {
    return (
      <div className="min-h-[300px] rounded-lg border border-border bg-surface/50 p-4 text-sm text-muted">
        Loading editor...
      </div>
    );
  }

  const addLink = () => {
    const url = window.prompt("Enter link URL (https://... or /path):");
    if (!url) return;
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const addImage = () => {
    setPickerOpen(true);
  };

  const btnClass = (active: boolean) =>
    cn(
      "rounded p-1.5 text-xs transition-colors",
      active ? "bg-blue-soft text-blue" : "text-muted hover:bg-surface hover:text-ink"
    );

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-paper">
      <div className="flex flex-wrap items-center gap-1 border-b border-border bg-surface/70 px-2.5 py-2">
        <button
          type="button"
          title="Heading 1"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={btnClass(editor.isActive("heading", { level: 1 }))}
        >
          <Heading1 className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Heading 2"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={btnClass(editor.isActive("heading", { level: 2 }))}
        >
          <Heading2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Heading 3"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={btnClass(editor.isActive("heading", { level: 3 }))}
        >
          <Heading3 className="h-4 w-4" />
        </button>

        <span className="mx-1 h-4 w-px bg-border" />

        <button
          type="button"
          title="Bold"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btnClass(editor.isActive("bold"))}
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Italic"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={btnClass(editor.isActive("italic"))}
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Inline Code"
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={btnClass(editor.isActive("code"))}
        >
          <Code className="h-4 w-4" />
        </button>

        <span className="mx-1 h-4 w-px bg-border" />

        <button
          type="button"
          title="Bullet List"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={btnClass(editor.isActive("bulletList"))}
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Ordered List"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={btnClass(editor.isActive("orderedList"))}
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Blockquote"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={btnClass(editor.isActive("blockquote"))}
        >
          <Quote className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Code Block"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={btnClass(editor.isActive("codeBlock"))}
        >
          <FileCode2 className="h-4 w-4" />
        </button>

        <span className="mx-1 h-4 w-px bg-border" />

        <button
          type="button"
          title="Insert Link"
          onClick={addLink}
          className={btnClass(editor.isActive("link"))}
        >
          <Link2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Insert Image"
          onClick={addImage}
          className={btnClass(false)}
        >
          <ImageIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Horizontal Divider"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={btnClass(false)}
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4 text-sm leading-relaxed text-ink">
        <EditorContent editor={editor} />
      </div>

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={({ url, alt }) => {
          editor.chain().focus().setImage({ src: url, alt }).run();
        }}
      />
    </div>
  );
}
