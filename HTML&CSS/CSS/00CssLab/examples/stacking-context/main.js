const parentBox = document.querySelector(".parent")

function renderLayers(fields) {
  const position = fields.position.value
  const isolation = fields.isolation.value
  const z = fields.level.value
  parentBox.style.position = position
  parentBox.style.isolation = isolation
  // ::before 不是普通 DOM 节点。用父级的自定义属性把数值传进去。
  parentBox.style.setProperty("--layer", z)

  // 直接读取浏览器排版后的尺寸，保留尺寸和绘制顺序之间的区别。
  const pseudo = getComputedStyle(parentBox, "::before")
  const width = parseFloat(pseudo.width)
  const height = parseFloat(pseudo.height)
  document.querySelector("#size").textContent = `蓝色 ::before　${width} × ${height} px`

  // 此解释针对本例中的普通文字、不透明背景和绝对定位伪元素。
  const fillsOuter = position === "static"
  const anchor = fillsOuter ? "伪元素铺满祖父级 .outer。" : "伪元素铺满父级 .parent。"
  let order, reason
  if (z !== "-1") {
    order = "灰底 → 文字 → 蓝色层"
    reason = "蓝色层盖住了文字。"
  } else if (isolation === "isolate") {
    order = "灰底 → 蓝色层 → 文字"
    reason = "父级建立了层叠上下文，蓝色层处于灰底与文字之间。"
  } else {
    order = "蓝色层 → 灰底 → 文字"
    reason = fillsOuter ? "灰底仅遮住蓝色层的中间部分。" : "灰底遮住了整个蓝色层。"
  }
  document.querySelector("#order").textContent = "从后到前　" + order
  document.querySelector("#reason").textContent = anchor + reason

  return `.outer {
  position: relative; isolation: isolate;
  display: grid; place-items: center;
  width: 280px; height: 160px;
  background: #e7e9ef; border-radius: 8px;
}
.parent {
  position: ${position}; isolation: ${isolation};
  display: flex; align-items: center; justify-content: center;
  width: 140px; height: 72px;
  background: #cdcfd9; border-radius: 8px;
}
.parent::before {
  content: ""; position: absolute; inset: 0;
  z-index: ${z};
  background: #a6c9fb; border-radius: 8px;
}`
}

mountLab(renderLayers)
