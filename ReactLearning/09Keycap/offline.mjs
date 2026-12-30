// 将 Vite 构建的单个入口和样式放进 HTML，方便双击运行。
import { readFileSync, writeFileSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const credits = ['LICENSE', 'node_modules/react/LICENSE', 'node_modules/react-dom/LICENSE', 'node_modules/scheduler/LICENSE']
const licenses = [...new Set(credits.map(read))].join('\n')
const html = read('dist/index.html')
  .replace(/<link rel="stylesheet" crossorigin href="(.*?)">/,
    (_, url) => '<style>' + read('dist' + url) + '</style>')
  .replace(/<script type="module" crossorigin src="(.*?)"><\/script>/,
    (_, url) => '<script type="module">' + read('dist' + url).replaceAll('</script', '<\\/script') + '</script>')
  .replace('</html>', '<!--\n' + licenses + '\n-->\n</html>')
writeFileSync('dist/keycap.html', html)
