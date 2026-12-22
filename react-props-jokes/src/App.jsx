import './App.css'
import Joke from './components/Joke'

function App() {
  return (
    <>
      <div className="container">
        <h1>Really bad jokes from Scrimba</h1>
        <Joke
          setup="I got my daughter a fridge for her birthday."
          punchline="I can't wait to see her face light up when she opens it."
        />
        <Joke
          setup="How did the hacker escape the police?"
          punchline="He just ransomware!"
        />
        <Joke
          setup="What's the best thing about Switzerland?"
          punchline="I don't know, but the flag is a big plus!"
        />
      </div>
    </>
  )
}

export default App
