import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin);
  cfg.addPassthroughCopy({ "public": "/" });
  return { dir: { input: "content", includes: "../_includes", data: "../_data", output: "_site" } };
}
