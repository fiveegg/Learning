// 仅维护目录、新建实验或导出单页时使用 Node.js，不需要 npm install。
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = dirname(fileURLToPath(import.meta.url))
const examples = join(root, "examples")
const [action = "index", slug, title, group = "其他", value = ""] = process.argv.slice(2)
const read = file => readFileSync(file, "utf8")
const write = (file, content) => writeFileSync(file, content, "utf8")
const validName = name => !!name && /^[a-z][a-z0-9-]*$/.test(name)
const escapeHTML = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;")

function create() {
  if (!validName(slug) || !title) throw Error("示例命令  node lab.mjs new border-radius 圆角 边框 16px")
  const folder = join(examples, slug)
  mkdirSync(folder) // 同名文件夹已存在时停止，保护已有实验。
  for (const file of ["index.html", "style.css", "main.js"]) {
    const source = read(join(root, "template", file))
    const keys = {slug, title, value}
    const content = source.replace(/{{(slug|title|value)}}/g, (_, name) => escapeHTML(keys[name]))
    write(join(folder, file), content)
  }
  const meta = {title, group, description: `调整 ${slug} 的值，观察${title}的变化。`, keywords: []}
  write(join(folder, "meta.json"), JSON.stringify(meta, null, 2) + "\n")
}

function buildCatalog() {
  const rows = readdirSync(examples, {withFileTypes: true})
    .filter(entry => entry.isDirectory() && validName(entry.name))
    .map(({name}) => {
      const meta = JSON.parse(read(join(examples, name, "meta.json")))
      return {keywords: [], ...meta, slug: name}
    })
    .sort((a, b) => a.group.localeCompare(b.group,"zh-CN") || a.slug.localeCompare(b.slug))
  // 目录可以通过 file:// 直接打开，避免在本地文件上使用 fetch。
  write(join(root, "catalog.js"), "// 由 node lab.mjs 生成。请编辑各实验的 meta.json。\nwindow.CSS_LABS = " +
    JSON.stringify(rows, null, 2) + "\n")
}

function exportPage(name) {
  if (!validName(name)) throw Error("示例命令  node lab.mjs export box-shadow")
  const folder = join(examples, name)
  const html = read(join(folder, "index.html"))
    .replace(/<a class="back"[^>]*>.*?<\/a>/, "")
    .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, path) =>
      "<style>\n" + read(resolve(folder, path)) + "\n</style>")
    .replace(/<script src="([^"]+)"><\/script>/g, (_, path) =>
      "<script>\n" + read(resolve(folder, path)) + "\n</script>")
  mkdirSync(join(root, "standalone"), {recursive: true})
  write(join(root, "standalone", name + ".html"), html)
}

if (action === "new") create()
if (action === "index" || action === "new") buildCatalog()
else if (action === "export") exportPage(slug)
else throw Error("支持的命令为 new、index、export")
