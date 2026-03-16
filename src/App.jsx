import { useEffect, useState } from "react"
import { Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function App() {

  const [logs, setLogs] = useState([])
  const [totalTime, setTotalTime] = useState(0)

  const [title, setTitle] = useState("")
  const [studyTime, setStudyTime] = useState("")
  const [date, setDate] = useState("")
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {

    fetch("https://study-log-api.onrender.com/logs")
      .then(res => res.json())
      .then(data => setLogs(data))

    fetch("https://study-log-api.onrender.com/logs/total-time")
      .then(res => res.json())
      .then(data => setTotalTime(data.total_time))

  }, [])

  // 追加
  const addLog = async () => {

    const newLog = {
      title: title,
      study_time: Number(studyTime),
      date: date,
      content: "",
      tag: "study"
    }

    await fetch("https://study-log-api.onrender.com/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newLog)
    })

    const res = await fetch("https://study-log-api.onrender.com/logs")
    const data = await res.json()
    setLogs(data)
  }

  // 削除
  const deleteLog = async (id) => {

    await fetch(`https://study-log-api.onrender.com/logs/${id}`, {
      method: "DELETE"
    })

    const res = await fetch("https://study-log-api.onrender.com/logs")
    const data = await res.json()
    setLogs(data)
  }

  // 編集保存
  const updateLog = async (id) => {

    const updatedLog = {
      title: title,
      study_time: Number(studyTime),
      date: date,
      content: "",
      tag: "study"
    }

    await fetch(`https://study-log-api.onrender.com/logs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedLog)
    })

    const res = await fetch("https://study-log-api.onrender.com/logs")
    const data = await res.json()

    setLogs(data)
    setEditingId(null)
  }

  const chartData = {
    labels: logs.map(log => log.date),
    datasets: [
      {
        label: "学習時間（分）",
        data: logs.map(log => log.study_time),
      },
    ],
  }

  return (
    <div style={{ padding: "40px" }}>

      <h1>Study Dashboard</h1>

      <h2>総学習時間</h2>
      <p>{totalTime} 分</p>

      <h2>学習ログ追加</h2>

      <input
        type="text"
        placeholder="タイトル"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="学習時間（分）"
        value={studyTime}
        onChange={(e) => setStudyTime(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={addLog}>
        追加
      </button>

      <Bar data={chartData} />

      <h2>学習ログ一覧</h2>

      <ul>
        {logs.map(log => (
          <li key={log.id}>

            {editingId === log.id ? (

              <>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <input
                  type="number"
                  value={studyTime}
                  onChange={(e) => setStudyTime(e.target.value)}
                />

                <button onClick={() => updateLog(log.id)}>
                  保存
                </button>
              </>

            ) : (

              <>
                {log.date} | {log.title} | {log.study_time} 分

                <button onClick={() => {
                  setEditingId(log.id)
                  setTitle(log.title)
                  setStudyTime(log.study_time)
                }}>
                  編集
                </button>

                <button onClick={() => deleteLog(log.id)}>
                  削除
                </button>

              </>

            )}

          </li>
        ))}
      </ul>

    </div>
  )
}

export default App