import { RichText } from "@payloadcms/richtext-lexical/react";
import type { JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

// The project does not ship @tailwindcss/typography, so `prose-*` classes are
// inert. Article body nodes get explicit converters instead, which also keeps
// the type scale in the club's display/mono system rather than a plugin's.
const LINK_CLASS =
  "font-semibold text-nord-navy-2 underline decoration-nord-navy-2/40 underline-offset-4 transition-colors hover:text-nord-gold-ink hover:decoration-nord-gold-ink";

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,

  // Links need to read as links: the body text is ink-coloured, so an unstyled
  // anchor is invisible. Only custom (external) URLs are styled here; internal
  // document links keep the default converter's href resolution.
  link: (args) => {
    const { node, nodesToJSX } = args;
    if (node.fields.linkType === "internal") {
      const base = defaultConverters.link;
      return typeof base === "function" ? base(args) : null;
    }

    return (
      <a
        className={LINK_CLASS}
        href={node.fields.url ?? ""}
        rel={node.fields.newTab ? "noopener noreferrer" : undefined}
        target={node.fields.newTab ? "_blank" : undefined}
      >
        {nodesToJSX({ nodes: node.children })}
      </a>
    );
  },

  heading: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });

    if (node.tag === "h2") {
      return (
        <h2 className="mt-14 font-display text-heading font-black uppercase leading-[1.1] tracking-[-0.01em] text-nord-ink first:mt-0">
          <span className="mb-3 block h-1 w-12 rounded-full bg-nord-gold" />
          {children}
        </h2>
      );
    }

    if (node.tag === "h3") {
      return (
        <h3 className="mt-10 font-display text-heading font-extrabold leading-[1.2] tracking-[-0.01em] text-nord-ink">
          {children}
        </h3>
      );
    }

    return (
      <h4 className="mt-8 font-mono text-meta font-bold uppercase tracking-[0.16em] text-nord-muted">
        {children}
      </h4>
    );
  },

  // The first paragraph of an article carries the lead-in and gets more air.
  paragraph: ({ node, nodesToJSX, parent, childIndex }) => {
    const children = nodesToJSX({ nodes: node.children });
    if (children.length === 0) return null;

    const isLead = parent.type === "root" && childIndex === 0;

    return (
      <p
        className={
          isLead
            ? "text-body font-medium leading-[1.65] text-nord-ink"
            : "mt-5 text-body leading-[1.75] text-nord-ink/85"
        }
      >
        {children}
      </p>
    );
  },

  list: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });

    if (node.listType === "number") {
      return (
        <ol className="mt-6 grid list-none gap-2 sm:grid-cols-3">{children}</ol>
      );
    }

    return (
      <ul className="mt-6 grid list-none gap-2 sm:grid-cols-3">{children}</ul>
    );
  },

  listitem: ({ node, nodesToJSX }) => (
    <li className="flex items-center gap-3 rounded-card border border-nord-line bg-nord-paper-2 px-4 py-3 font-display text-body font-extrabold uppercase tracking-[0.02em] text-nord-ink">
      <span className="h-2 w-2 shrink-0 rounded-full bg-nord-gold" />
      {nodesToJSX({ nodes: node.children })}
    </li>
  ),

  quote: ({ node, nodesToJSX }) => (
    <blockquote className="mt-8 border-l-2 border-nord-gold py-1 pl-5 font-display text-heading font-bold leading-[1.35] text-nord-ink">
      {nodesToJSX({ nodes: node.children })}
    </blockquote>
  ),
});

export function NewsRichText({ data }: { data: SerializedEditorState }) {
  return <RichText converters={converters} data={data} disableContainer />;
}
