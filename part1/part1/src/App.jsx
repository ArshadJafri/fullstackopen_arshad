import {useState} from 'react'


const Display = (props) =>{
  return(
    <div>
      {props.counter}
    </div>
  )

}

const Button = (props) =>{
  
  return(
    <div>
      <button onClick={props.onClick}>
        {props.text}
      </button>
    </div>
  )
}


const App = () =>{
  const [counter, setCounter] = useState(0)
  console.log("Rendering with counter value", counter)

  const increment  = () => {
    console.log("Incrementing", counter)    
    setCounter(counter+1) } 
  const reset = () => {
    console.log("Restting",counter)
    setCounter(0)}
  const decrement = () => {
    console.log("Decrementing", counter)
    setCounter(counter-1)
  }

  return(
    <div>
     
      <Display counter ={counter} />
      <Button onClick={increment} text="++" />
      <Button onClick={reset} text ="000" />
      <Button onClick={decrement} text ="---" />
    

    </div>
  )
}


export default App