// 简单属性可以直接使用这个输入框。需要多个控件时，替换这个函数和页面里的 form。
const property = document.body.dataset.lab
const box = document.querySelector(".box")
const hint = document.querySelector("#hint")
function render(fields) {
  const value = fields.propertyValue.value.trim()
  const valid = value && CSS.supports(property, value)
  hint.textContent = value && !valid ? "浏览器无法应用这个值，已恢复默认样式。" : ""
  if (valid) box.style.setProperty(property, value)
  else box.style.removeProperty(property)
  return valid ? `${property}: ${value};` : `/* ${property} 使用原样式 */`
}
mountLab(render)
