import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [jokes, setJokes] = useState([])
  
  useEffect(() => {
    
    // this method is called promise, axios.get returns promise if fulfilled .then function is called if not fullfilled .catch function is called
    
    axios.get("api/jokes")
      .then((response) => {
        setJokes(response.data)
      })
      .catch((error) => {
        console.log(error)
      })

      /*
    // this method is Immediately Invoked Function Expression(IIFE) with async await and try-catch handles error this is alternative for using promise

    (async () => {
    try {
      const response = await axios.get("api/jokes");
      setJokes(response.data);
    } catch (error) {
      console.log(error);
    }
  })();
  */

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