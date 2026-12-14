import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import BookNowButton from "../app/components/BookNowButton";
import { LanguageProvider } from "../app/contexts/LanguageContext";
import sitemap from "../app/sitemap";

test("the booking button links directly to Casita Homes before hydration", () => {
  const html = renderToStaticMarkup(
    <LanguageProvider>
      <BookNowButton />
    </LanguageProvider>,
  );

  assert.match(html, /^<a [^>]*href="https:\/\/casitahomes\.com\/properties\/zii"[^>]*>Reserva tu estancia<\/a>$/);
  assert.doesNotMatch(html, /target="_blank"/);
});

test("the legacy booking redirect is excluded from the sitemap", () => {
  assert.ok(sitemap().every(({ url }) => new URL(url).pathname !== "/booking"));
});
