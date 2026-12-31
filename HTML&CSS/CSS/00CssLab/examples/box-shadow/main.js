const box = document.querySelector(".box")

// 颜色选择器返回 #339cff。每两位十六进制数对应一个颜色通道。
function rgba(hex, percent) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${percent / 100})`
}

// HTML 中的 name 和这里的字段一一对应。
function renderShadow(fields) {
  const x = fields.x.value + "px"
  const y = fields.y.value + "px"
  const blur = fields.blur.value + "px"
  const spread = fields.spread.value + "px"
  const inset = fields.inset.checked ? "inset " : ""
  const color = rgba(fields.color.value, fields.alpha.value)
  const shadow = `${inset}${x} ${y} ${blur} ${spread} ${color}`
  box.style.boxShadow = shadow
  return `box-shadow: ${shadow};`
}

mountLab(renderShadow)
