# CSS 实验目录

每个实验都有独立页面。根目录的 `index.html` 只提供搜索和链接，不载入实验的代码。可按 CSS 名称、分类、中文解释和关键词查找。例如搜 `isolation`、`z-index` 或「子绝父相」都能找到定位实验。

## 日常使用

解压后双击根目录的 `index.html`，也可以直接打开 `examples/box-shadow/index.html` 或 `examples/stacking-context/index.html`。想经常回看其中一页，在浏览器按 ⌘D 收藏即可。最好先将整个文件夹放到固定位置，之后移动文件会改变书签地址。

查看和调参不需要安装依赖。用 Cursor 打开整个文件夹，保存修改后刷新浏览器。浏览器允许本地存储时，每个实验会单独记住上次的选择。「重置」只影响当前页。若浏览器限制本地文件的存储和剪贴板权限，仍可调参和手动复制。

## 第一次扩展

在 Cursor 中打开这个目录，在包含 `lab.mjs` 的文件夹打开终端。用安装了 Node.js 的电脑执行下面一行即可创建「圆角」实验。

```bash
node lab.mjs new border-radius 圆角 边框 16px
```

命令依次接收英文目录名、中文标题、分类和初始值。最后两项可以省略。多个词组成的值需加引号，例如 `node lab.mjs new outline 轮廓 边框 "3px solid #339cff"`。目录名使用小写英文字母开头，后面可接数字和短横线。已经存在的目录不会被覆盖。

刷新目录页，打开「圆角」。把输入框的 `16px` 改成 `50%`，观察矩形。新页面是通用的单属性起点，默认将属性应用在 `.box` 上。像 `gap` 这样的属性需要多个子元素，可以在新目录中加入子元素并设置 flex 或 grid 布局。

## 每个实验的文件

- `index.html` 放演示对象和交互控件。用 `name` 为控件命名。
- `style.css` 定义这个实验自己的布局、初始状态和伪元素。
- `main.js` 中的函数接收表单控件，修改演示对象，再返回可复制的 CSS。
- `meta.json` 提供目录标题、分类、简介和检索词。需要同时修改页面标题时，更新该页的 `<title>` 和 `<h1>`。

修改实验本身，刷新页面即可。更改分类和搜索词、手动增删目录后，运行一次 `node lab.mjs` 再刷新目录。它会读取 `examples/` 下各个实验的 `meta.json`，生成 `catalog.js`。无需手写导航链接。

`shared/base.css` 管理公共外观，`shared/lab.js` 管理输入事件、重置、复制和本地记忆。`template/` 决定后续生成的实验长什么样。改模板不会回写已有实验。

## 把输入框换成滑块

新建圆角示例后，可把它的 `index.html` 中的 `<form>` 整段替换成下面的内容。

```html
<form id="controls">
  <label class="slider" for="radius">
    圆角半径 <output for="radius" data-unit="px"></output>
    <input type="range" id="radius" name="radius" min="0" max="60" value="16">
  </label>
</form>
```

将该实验的 `main.js` 换成下面的代码。

```js
const box = document.querySelector(".box")
mountLab(fields => {
  const radius = fields.radius.value + "px"
  box.style.borderRadius = radius
  return `border-radius: ${radius};`
})
```

浏览器改变滑块值时，公共脚本会重新调用上面的函数，同时更新数值标签和代码。你只需要维护圆角本身的逻辑。想从头理解这个过程，可以先读 `examples/box-shadow/start.html`，它只用一根滑块和一个事件监听器。

## 单独带走一个实验

```bash
node lab.mjs export box-shadow
```

命令把当前页面的样式和脚本嵌入 `standalone/box-shadow.html`，移除目录链接。只需带走这一个文件。把最后的目录名换成 `stacking-context` 或未来新建的实验名即可。日后修改源文件，再运行同一条导出命令更新副本。

导出工具按模板中的本地样式和脚本标签工作。自行加入的图片、字体、外部模块等资源需要单独处理。源文件始终保留在 `examples/` 里。

## 可查阅的资料

- [MDN 的 range 控件](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/input/range) 和 [input 事件](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/input_event)
- [MDN 的 box-shadow 参考](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/box-shadow) 和 [多层阴影生成器](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Guides/Backgrounds_and_borders/Box-shadow_generator)
- [包含块](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Guides/Display/Containing_block)、[层叠上下文](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Guides/Positioned_layout/Stacking_context) 和 [读取伪元素样式](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/getComputedStyle)
