const Header = (props) => <h1>{props.course}</h1>

const Content = (props) => (
    <div>
  {props.parts.map(part =>
    <Part key={part.id} part={part}/>
  )}
    </div>
)

const Part = (props) => (
  <p>
    {props.part.name} {props.part.exercises}
  </p>
)

const Total = (props) => {
const total = props.parts.reduce((sum,part) => {
    console.log('what si happening', sum, part)
    return sum + part.exercises
},0)
    
    return (
        <h4>total of {total} exercises</h4>
    )
}
const Course = ({course}) =>{
return (
    <div> 
      <Header course={course.name} />
      <Content parts={course.parts} />
    <Total parts={course.parts}/>

    </div>
)
}

export default Course