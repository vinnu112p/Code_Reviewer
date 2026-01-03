import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from 'react-simple-code-editor'
import prism from "prismjs"
import axios from 'axios'
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState(`
        function sum(){
        return 1 + 1;
        }
        
        
        ` )

  const [Review, setReview] = useState()

  const [theme, setTheme] = useState('dark');

  function toggleTheme() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }


  useEffect(() => {
    prism.highlightAll();
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme])

  async function review() {

    const response = await axios.post('http://localhost:3000/ai/get-review', { code })

    setReview(response.data)

  }

  return (
    <>

      <main>
        <div className="header">
          <h3>CODE REVIEWER</h3>
          <div
            onClick={toggleTheme}
            className="theme-toggle"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </div>
        </div>

        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code","Fira Mono",monospace',
                fontSize: 15,
                border: "none",
                borderRadius: "12px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <div
            onClick={review}
            className="review">Review Code</div>
        </div>
        <div className="right">
          <Markdown rehypePlugins={[rehypeHighlight]}>{Review}</Markdown>
        </div>
      </main>

    </>
  )
}

export default App
