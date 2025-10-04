const Hello = (props) => {
  console.log(props)
  return (
    <div>
      <p>This is hello {props.name} and age is  {props.age}</p>
    </div>
  )
}

const App = () => {
  const now = new Date()
  const name = "Jafri"
  const age =20
  const a = 10
  const b =20
  console.log(now, a+b)

  const friends  =[
    {name:"wolf", age:20},
    {
      name:"don",age:24
    }
  ]
  return(
    <div>
      <p>Hello Arshad, it is  {now.toString()}</p>
      <p>{a} +{b} = {a+b}</p>
      <Hello name ={name} age ={age} />
      <Hello name ={'sarah'} age ={18} />
      <p>
        {friends[0].name} {friends[0].age}
      </p>
      <p>
        {friends[1].name} {friends[1].age}
      </p>
    </div>
  )
}

export default App