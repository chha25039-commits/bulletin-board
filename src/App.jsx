import { useEffect, useState } from 'react'

function App() {
  const [threads, setThreads] = useState([])

  useEffect(() => {
    fetch('https://railway.bulletinboard.techtrain.dev/threads?offset=0')
      .then((res) => res.json())
      .then((data) => setThreads(data))
  }, [])

  return (
    <div>
      <h1>掲示板</h1>
      <ul>
        {threads.map((thread) => (
          <li key={thread.id}>{thread.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default App