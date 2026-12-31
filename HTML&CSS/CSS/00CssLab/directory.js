// 目录只读元数据。实验的样式与交互只会在各自的页面加载。
const search = document.querySelector("#search")
const catalog = document.querySelector("#catalog")
const count = document.querySelector("#count")

function element(tag, text) {
  const node = document.createElement(tag)
  node.textContent = text
  return node
}

function listExperiments() {
  const words = search.value.trim().toLowerCase().split(/\s+/)
  const hits = window.CSS_LABS.filter(item => {
    const text = [item.slug, item.title, item.group, item.description, ...item.keywords]
      .join(" ").toLowerCase()
    return words.every(word => text.includes(word))
  })
  catalog.replaceChildren()
  count.textContent = `${hits.length} 个实验`
  if (!hits.length) catalog.append(element("p", "没找到匹配的实验，试试更短的关键词。"))
  let group
  for (const item of hits) {
    if (item.group !== group) {
      group = item.group
      catalog.append(element("h2", group))
    }
    const link = document.createElement("a")
    link.className = "entry"
    link.href = `examples/${item.slug}/index.html`
    link.append(element("strong", item.slug), element("span", item.title),
                element("small", item.description))
    catalog.append(link)
  }
}
search.addEventListener("input", listExperiments)
window.addEventListener("pageshow", listExperiments)
listExperiments()
