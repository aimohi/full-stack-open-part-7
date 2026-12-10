import { useAnecdotes } from '../hooks/index.js' 

const AnecdoteList = () => {
    const { anecdotes, deleteAnecdote } = useAnecdotes()
    return (
        <div>
            <h2>Anecdotes</h2>
            <ul>
                {anecdotes.map(anecdote => (
                    <li key={anecdote.id}>
                        {anecdote.content} by {anecdote.author}
                        <button onClick={() => deleteAnecdote(anecdote.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default AnecdoteList
