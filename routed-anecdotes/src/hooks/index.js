import { useState, useEffect } from 'react'
import anecdotesService from '../services/anecdotes.js'

let anecdotesState = []
let setAnecdotesState

export const useField = (type) => {
    const [value, setValue] = useState('')

    const onChange = (event) => {
        setValue(event.target.value)
    }

    return {
        inputProps: {
        type,
        value,
            onChange
        },
        reset: () => setValue('')
    }
}

export const useAnecdotes = () => {
    const [anecdotes, setAnecdotes] = useState(anecdotesState)
    setAnecdotesState = setAnecdotes
    useEffect(() => {
        const fetchAnecdotes = async () => {
            try {
                const anecdotes = await anecdotesService.getAll()
                anecdotesState = anecdotes
                setAnecdotes(anecdotes)
            } catch (error) {
                console.error(error)
            }
        }
        fetchAnecdotes()
    }, [])

    const addAnecdote = async (anecdote) => {
        try {
            const newAnecdote = await anecdotesService.createNew(anecdote)
            anecdotesState = anecdotes.concat(newAnecdote)
            setAnecdotes(anecdotesState)
        } catch (error) {
            console.error(error)
        }
    }

    const deleteAnecdote = async (id) => {
        try {
            await anecdotesService.deleteAnecdote(id)
            anecdotesState = anecdotes.filter((anecdote) => anecdote.id !== id)
            setAnecdotes(anecdotesState)
        } catch (error) {
            console.error(error)
        }
    }
    return { anecdotes, addAnecdote, deleteAnecdote }
}