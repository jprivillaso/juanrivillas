import katex from "katex";

export function Equation({
  latex,
  display = true,
  caption,
}: {
  latex: string;
  display?: boolean;
  caption?: string;
}) {
  const html = katex.renderToString(latex, {
    throwOnError: false,
    displayMode: display,
    output: "htmlAndMathml",
  });
  return (
    <figure className="talk-equation">
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {caption ? <figcaption className="talk-caption">{caption}</figcaption> : null}
    </figure>
  );
}
