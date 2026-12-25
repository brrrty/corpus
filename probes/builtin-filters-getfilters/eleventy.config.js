import { I18nPlugin, HtmlBasePlugin, RenderPlugin, InputPathToUrlTransformPlugin } from "@11ty/eleventy";
import { VentoPlugin } from "eleventy-plugin-vento";

export default function (c) {
  const seen = [];
  const snap = (label) => {
    const list = (o) => Object.keys(o).join(" ");
    seen.push(`${label}\n  filters: ${list(c.getFilters())}\n  shortcodes: ${list(c.getShortcodes())}\n  paired: ${list(c.getPairedShortcodes())}`);
  };
  snap("start");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  snap("after i18n");
  c.addPlugin(HtmlBasePlugin);
  snap("after htmlbase");
  c.addPlugin(InputPathToUrlTransformPlugin);
  snap("after inputpath");
  c.addPlugin(RenderPlugin);
  snap("after render");
  c.addPlugin(() => snap("inside a later plugin"));
  c.addPlugin(VentoPlugin);
  c.addGlobalData("seen", () => seen.join("\n"));
  return { dir: { input: "src" }, pathPrefix: "/sub/" };
}
