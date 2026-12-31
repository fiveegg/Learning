// 每个页面只调用一次 mountLab。页面自己的函数负责演示效果，返回要展示的 CSS。
function mountLab(render) {
  const form = document.querySelector("#controls")
  const code = document.querySelector("#code")
  const feedback = document.querySelector("#feedback")
  const storageKey = "css-lab:v1:" + document.body.dataset.lab

  function update() {
    feedback.textContent = ""
    for (const output of form.querySelectorAll("output[for]")) {
      const field = document.getElementById(output.getAttribute("for"))
      output.value = field.value + (output.dataset.unit || "")
      field.setAttribute("aria-valuetext", output.value)
    }
    code.textContent = render(form.elements)
  }

  // 不同实验的设置分开保存。禁止本地存储的浏览器仍能打开并操作。
  const fields = form.querySelectorAll("input[name], select[name], textarea[name]")
  function save() {
    const values = {}
    for (const field of fields) {
      values[field.name] = field.type === "checkbox" ? field.checked : field.value
    }
    try { localStorage.setItem(storageKey, JSON.stringify(values)) } catch {}
  }

  function restore() {
    let saved
    try { saved = JSON.parse(localStorage.getItem(storageKey)) } catch { return }
    if (!saved) return
    for (const field of fields) {
      const value = saved[field.name]
      if (field.type === "checkbox") field.checked = value === true
      else if (field.tagName === "SELECT") {
        if (Array.from(field.options).some(item => item.value === value)) field.value = value
      } else if (typeof value === "string") field.value = value
    }
  }

  form.addEventListener("submit", event => event.preventDefault())
  form.addEventListener("input", update)
  form.addEventListener("change", () => { update(); save() })
  document.querySelector("#reset").addEventListener("click", () => {
    form.reset()
    update()
    save()
    feedback.textContent = "已恢复默认值"
  })
  document.querySelector("#copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent)
      feedback.textContent = "CSS 已复制"
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(code)
      feedback.textContent = "代码已选中，请按 ⌘C 或 Ctrl+C 复制。"
    }
  })
  restore()
  update()
}
