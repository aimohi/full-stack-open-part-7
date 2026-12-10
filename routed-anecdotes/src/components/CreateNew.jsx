import { useState } from "react"
import { useNavigate } from "react-router"
import { useField, useAnecdotes } from "./../hooks/index.js"

const CreateNew = () => {
    const content = useField("text")
    const author = useField("text")
    const info = useField("text")
    const navigate = useNavigate()
    const { addAnecdote } = useAnecdotes()

  const handleSubmit = (e) => {
    e.preventDefault()
      addAnecdote({
          content: content.inputProps.value,
          author: author.inputProps.value,
          info: info.inputProps.value,
          votes: 0
      })
    navigate("/")
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input
                      name="content"
                      {...content.inputProps}
          />
        </div>
        <div>
          author
          <input
                      name="author"
                      {...author.inputProps}
          />
        </div>
        <div>
          url for more info
          <input
                      name="info"
                      {...info.inputProps}
          />
        </div>
              <button>create</button>
              <button type="reset" onClick={() => {
                  content.reset()
                  author.reset()
                  info.reset()
              }
                }>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
