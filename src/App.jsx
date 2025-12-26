import { useState,useEffect, useRef  } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Chart } from '@antv/g2';

function App() {
  const [count, setCount] = useState(0)
 const chartRef = useRef(null); // 保存图表实例 
 const containerRef = useRef(null); // 保存 DOM 容器
const data = [
  { letter: 'A', frequency: 0.08167 },
  { letter: 'B', frequency: 0.01492 },
  { letter: 'C', frequency: 0.02782 },
  { letter: 'D', frequency: 0.04253 },
  { letter: 'E', frequency: 0.12702 },
  { letter: 'F', frequency: 0.02288 },
  { letter: 'G', frequency: 0.02015 },
  { letter: 'H', frequency: 0.06094 },
  { letter: 'I', frequency: 0.06966 },
  { letter: 'J', frequency: 0.00153 },
  { letter: 'K', frequency: 0.00772 },
  { letter: 'L', frequency: 0.04025 },
  { letter: 'M', frequency: 0.02406 },
  { letter: 'N', frequency: 0.06749 },
  { letter: 'O', frequency: 0.07507 },
  { letter: 'P', frequency: 0.01929 },
  { letter: 'Q', frequency: 0.00095 },
  { letter: 'R', frequency: 0.05987 },
  { letter: 'S', frequency: 0.06327 },
  { letter: 'T', frequency: 0.09056 },
  { letter: 'U', frequency: 0.02758 },
  { letter: 'V', frequency: 0.00978 },
  { letter: 'W', frequency: 0.0236 },
  { letter: 'X', frequency: 0.0015 },
  { letter: 'Y', frequency: 0.01974 },
  { letter: 'Z', frequency: 0.00074 },
];
 useEffect(() => {
   if (!containerRef.current) return; // 如果已有图表，先销毁 if (chartRef.current)
    // { chartRef.current.destroy(); } // 创建新图表 
  const chart = new Chart({ container: containerRef.current, autoFit: true, height: 300, }); 
  chart.interval().data(data).encode('x', 'letter').encode('y', 'frequency');
   chart.render(); chartRef.current = chart; // 保存实例 // 清理函数：组件卸载时销毁图表 
   return () => { if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null; } }; 
  }, 
   [data]);

  return (
    <>
      <div>
        <div ref={containerRef} style={{ width: '100%', marginTop: '20px' }}></div> 
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
