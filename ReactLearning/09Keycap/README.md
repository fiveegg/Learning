# 键帽练习

根据 [Lynel 的 iOS 机械键盘概念图](https://x.com/LynelDesign/status/2111383376251027661) 独立编写的 React 网页示例。代码采用 MIT 许可，见 LICENSE。原设计归原作者所有。项目没有使用原帖的图片、Clink 的代码或素材。

## 先试一把

使用 Node.js 22.12 或更高的 22.x、24.x，在解压后的项目目录运行

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。要生成可离线打开的单文件，运行 `npm run offline`，双击 `dist/keycap.html`。

点一下「平面」，按住 q。再依次换成「倒角」和「凹面」，观察键帽底部与字母周围的亮度。右下角的月亮可以切换配色，左下角的笑脸可切换表情。把焦点移进试打区，实体键盘的按键也会联动。

## 从一个键开始

先看 `src/Keyboard.jsx` 里的 `Keycap`。按钮的位置固定，按下时只移动里面的 `.cap`，手指一直落在同一个点击区域内。这个组件可以单独使用。在同一目录里的 React 组件中试试这段代码。

```jsx
import React, { useState } from 'react'
import { Keycap } from './Keyboard.jsx'

export default function OneKey() {
  const [count, setCount] = useState(0)
  return (
    <div className="keyboard" data-surface="scoop" style={{ width: 'min(100%, 420px)' }}>
      <div className="row" style={{ width: '9.1%', margin: 'auto' }}>
        <Keycap label="q" onPress={() => setCount(n => n + 1)}>q</Keycap>
      </div>
      <output>按了 {count} 次</output>
    </div>
  )
}
```

`src/keycap.css` 里的 `--rim` 控制外壳，上亮下暗。`.cap::before` 用 `--dish` 做反向渐变，模拟一块向里凹的键面。试着调换这两个渐变的颜色顺序，再把 `--travel` 从 `.55cqw` 调成 `.2cqw`，看看怎样的键程最自然。这里的 `1cqw` 对应键盘宽度的百分之一。

再读 `src/main.jsx`。输入区保留光标和选区，`type()` 负责插入与删除，`highlight()` 用实体键盘事件更新按下的键。改变按键形状和配色时，输入区的文字会保留。

## 适用范围

这是浏览器里的交互练习，无法安装为 iOS 系统输入法。候选栏使用一小组本地英文单词。为了试用方便，字母页左下方用 123 切换数字，原图的麦克风位置改成了配色开关。所有输入仅在当前页面内处理，刷新即清空。
