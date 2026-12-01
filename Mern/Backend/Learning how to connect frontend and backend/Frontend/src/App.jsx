import React from 'react'
import { useState,useEffect } from 'react'
import axiss from 'axios'

const App = () => {
  const [jokes, setJokes] = useState([])
  
  useEffect(() => {
    axiss.get("api/jokes")
      .then((response) => {
        setJokes(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])
  return (
    <>
      <h1 >My Joke App</h1>
      <p >Total jokes: {jokes.length}</p>
        {
        jokes.map((joke,index) => (

           <div key={joke.id}>
            <h2>{index+1}. {joke.title}</h2>
            <p>{joke.joke}</p>
          </div>
        ))
      }
    </>
  )
}

export default App