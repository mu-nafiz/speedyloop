import React from "react";
import { sanitizeUrl, slugify } from "@/lib/utils";
import { CodeBlockWithCopy } from "./CodeBlockWithCopy";
import type { TipTapDoc, TipTapNode } from "@/types/cms";

function renderMarks(text: string, marks?: TipTapNode["marks"], key?: string) {
  if (!marks || marks.length === 0) return text;
  return marks.reduce<React.ReactNode>((acc, mark, idx) => {
    const k = `${key}-m-${idx}`;
    switch (mark.type) {
      case "bold":
        return <strong key={k} className="font-semibold text-ink">{acc}</strong>;
      case "italic":
        return <em key={k}>{acc}</em>;
      case "code":
        return (
          <code
            key={k}
            className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-ink"
          >
            {acc}
          </code>
        );
      case "link": {
        const href = sanitizeUrl(
          typeof mark.attrs?.href === "string" ? mark.attrs.href : undefined
        );
        if (!href) return acc;
        const isExternal = href.startsWith("http");
        return (
          <a
            key={k}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="font-medium text-blue underline decoration-blue/40 underline-offset-4 hover:decoration-blue"
          >
            {acc}
          </a>
        );
      }
      default:
        return acc;
    }
  }, text);
}

function renderInline(nodes?: TipTapNode[], prefix = "in"): React.ReactNode {
  if (!nodes) return null;
  return nodes.map((node, i) => {
    const key = `${prefix}-${i}`;
    if (node.type === "text") {
      return (
        <React.Fragment key={key}>
          {renderMarks(node.text ?? "", node.marks, key)}
        </React.Fragment>
      );
    }
    if (node.type === "hardBreak") {
      return <br key={key} />;
    }
    return null;
  });
}

function renderNode(node: TipTapNode, index: number): React.ReactNode {
  const key = `block-${index}`;
  switch (node.type) {
    case "heading": {
      const level = Number(node.attrs?.level ?? 2);
      const rawText = node.content?.map((c) => c.text ?? "").join("") ?? "";
      const headingId = slugify(rawText) || `section-${index}`;
      const children = renderInline(node.content, key);
      if (level === 1) {
        return (
          <h1 id={headingId} key={key} className="scroll-mt-24 mt-10 mb-4 text-3xl font-bold tracking-tight text-ink">
            {children}
          </h1>
        );
      }
      if (level === 2) {
        return (
          <h2 id={headingId} key={key} className="scroll-mt-24 mt-10 mb-3 text-2xl font-bold tracking-tight text-ink">
            {children}
          </h2>
        );
      }
      if (level === 3) {
        return (
          <h3 id={headingId} key={key} className="scroll-mt-24 mt-7 mb-2 text-xl font-semibold text-ink">
            {children}
          </h3>
        );
      }
      return (
        <h4 id={headingId} key={key} className="scroll-mt-24 mt-6 mb-2 text-lg font-semibold text-ink">
          {children}
        </h4>
      );
    }

    case "paragraph":
      return (
        <p key={key} className="my-4 text-base leading-7 text-ink/85 sm:text-[17px]">
          {renderInline(node.content, key)}
        </p>
      );

    case "bulletList":
      return (
        <ul key={key} className="my-5 list-disc space-y-2 pl-6 text-ink/85">
          {node.content?.map((item, idx) => (
            <li key={`${key}-li-${idx}`} className="leading-7">
              {item.content?.map((child, cidx) =>
                child.type === "paragraph" ? (
                  <span key={`${key}-p-${cidx}`}>
                    {renderInline(child.content, `${key}-p-${cidx}`)}
                  </span>
                ) : (
                  renderNode(child, cidx)
                )
              )}
            </li>
          ))}
        </ul>
      );

    case "orderedList":
      return (
        <ol key={key} className="my-5 list-decimal space-y-2 pl-6 text-ink/85">
          {node.content?.map((item, idx) => (
            <li key={`${key}-oli-${idx}`} className="leading-7">
              {item.content?.map((child, cidx) =>
                child.type === "paragraph" ? (
                  <span key={`${key}-op-${cidx}`}>
                    {renderInline(child.content, `${key}-op-${cidx}`)}
                  </span>
                ) : (
                  renderNode(child, cidx)
                )
              )}
            </li>
          ))}
        </ol>
      );

    case "blockquote":
      return (
        <blockquote
          key={key}
          className="my-6 border-l-4 border-blue bg-surface/80 px-5 py-4 text-ink/90 italic"
        >
          {node.content?.map((child, idx) => renderNode(child, idx))}
        </blockquote>
      );

    case "codeBlock": {
      const lang =
        typeof node.attrs?.language === "string" && node.attrs.language
          ? node.attrs.language
          : "text";
      const code = node.content?.map((c) => c.text ?? "").join("") ?? "";
      return <CodeBlockWithCopy key={key} language={lang} code={code} />;
    }

    case "image": {
      const src = sanitizeUrl(
        typeof node.attrs?.src === "string" ? node.attrs.src : undefined
      );
      if (!src) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      const title = typeof node.attrs?.title === "string" ? node.attrs.title : "";
      return (
        <figure key={key} className="my-8">
          <img
            src={src}
            alt={alt}
            className="w-full rounded-lg border border-border object-cover"
          />
          {(title || alt) && (
            <figcaption className="mt-2 text-center text-xs text-muted">
              {title || alt}
            </figcaption>
          )}
        </figure>
      );
    }

    case "horizontalRule":
      return <hr key={key} className="my-8 border-border" />;

    default:
      return null;
  }
}

export function TipTapRenderer({ doc }: { doc?: TipTapDoc | null }) {
  if (!doc || !Array.isArray(doc.content)) {
    return null;
  }

  return (
    <div className="max-w-none">
      {doc.content.map((node, index) => renderNode(node, index))}
    </div>
  );
}
