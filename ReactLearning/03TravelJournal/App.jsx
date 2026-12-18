import Header from './components/Header.jsx'
import Entry from './components/Entry.jsx'
import data from './data.js'

export default function App() {
  const entryElement = data.map((entry) => {
    return <Entry
    entry = {entry}
    />
  })
  return (
    <>
      <Header />
      <main className="container">
          {entryElement}
      </main>
    </>
  )
}
