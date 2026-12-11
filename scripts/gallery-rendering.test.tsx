import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { GalleryView } from "../src/components/gallery/gallery-view";

test("public gallery includes saved category filters only when they contain media", () => {
  const markup = renderToStaticMarkup(
    <GalleryView
      categories={[
        { slug: "events", label: "Company events" },
        { slug: "empty", label: "Empty category" },
      ]}
      items={[
        {
          id: "event",
          src: "/new/factory.png",
          caption: "Event photo",
          alt: "Event",
          category: "events",
        },
      ]}
    />,
  );
  assert.ok(markup.includes("Company events"));
  assert.ok(!markup.includes("Empty category"));
  assert.ok(markup.includes("Preview: Event"));
});
