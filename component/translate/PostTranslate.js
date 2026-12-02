import React, { useEffect, useState } from "react";
import { LANGUAGES } from "./languages";
import { translatePost } from "./translateContent";

/**
 * The "Translate" picker on an ad or blog page. It changes only that post's
 * title and text. The header, menus and the rest of the page stay as they are;
 * the header has its own switcher for the whole site.
 */
const ORIGINAL = "original";
const RIGHT_TO_LEFT = ["ar", "he", "fa", "ur"];

export function usePostTranslation({ title, html }) {
  const [lang, setLang] = useState(""); // "" = same as the rest of the site
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
    if (!lang || lang === ORIGINAL || (!title && !html)) return undefined;
    let cancelled = false;
    translatePost({ title, html }, lang)
      .then((translated) => {
        if (!cancelled) setResult({ ...translated, lang, from: [title, html] });
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [lang, title, html]);

  const done =
    result &&
    result.lang === lang &&
    result.from[0] === title &&
    result.from[1] === html;
  // Text picked here must not be translated a second time by the site widget.
  const fixed = done || lang === ORIGINAL;

  return {
    lang,
    setLang,
    title: done ? result.title : title,
    html: done ? result.html : html,
    loading: Boolean(lang) && lang !== ORIGINAL && !done && !error,
    error,
    // Use as the React key of every element showing the title or text. A new
    // element is made on each change, so React never has to patch text nodes
    // that the site-wide widget has rewritten.
    version: fixed ? lang : "site",
    contentProps: {
      translate: fixed ? "no" : undefined,
      lang: done ? lang : undefined,
      dir: done && RIGHT_TO_LEFT.includes(lang) ? "rtl" : undefined,
    },
    protect: fixed ? "notranslate" : "",
  };
}

export const PostTranslateSelect = ({ translation }) => {
  const { lang, setLang, loading, error } = translation;
  const note = { fontSize: "0.8rem", color: "var(--text-muted)" };

  return (
    <span
      className='notranslate'
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 6,
      }}
    >
      <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
        Translate:
      </span>
      <select
        className='themed-select'
        aria-label='Translate this post'
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        style={{ width: "auto", fontSize: "0.85rem" }}
      >
        <option value=''>Choose language</option>
        <option value={ORIGINAL}>Original</option>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name}
          </option>
        ))}
      </select>
      <span role='status' style={note}>
        {loading ? "Translating..." : ""}
        {error ? "Could not translate this post. Please try again later." : ""}
      </span>
    </span>
  );
};
