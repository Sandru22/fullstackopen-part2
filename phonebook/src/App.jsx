import { useEffect, useState } from 'react'
import axios from 'axios'
import BadNotification from './components/BadNotification'
import GoodNotification from './components/GoodNotification'
import personService from './services/persons'

const Filter = (props) => {
  return (
    <div>
      filter shown with <input 
      value={props.search}
      onChange={props.handleSearchChange}/> 
    </div>
  )
}

const PersonForm = (props) => {
  return(
    <form onSubmit={props.addPerson}>
      <div>
        name: <input 
        value={props.newName}
        onChange={props.handleNameChange}
        />
      </div>
      <div>
        number: <input 
        value={props.newNumber}
        onChange={props.handleNumberChange}
        />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const Persons = (props) => {
  const filteredPerson = props.persons.filter(person => person.name.toLowerCase().includes(props.search.toLowerCase()))
  return(
    <ul>
      {filteredPerson.map(person => <li key={person.id}>{person.name} {person.number} <button onClick={()=>props.handleDelete(person.id,person.name)}>delete</button></li>)}
    </ul>
  )
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  const [gooderrorMessage, setGoodErrorMessage] = useState(null)
  const [baderrorMessage, setBadErrorMessage] = useState(null)

  useEffect(() => {
    personService.getAll().then((initialPersons) => {
      setPersons(initialPersons)
    })
  }, [])

  console.log('render',persons.length,'persons')

  const handleDelete = (id,name)=>{
    if(window.confirm(`Delete ${name}`)){
      personService.remove(id)
       .then(() => {
          setPersons(persons.filter(person => person.id !== id))
        })
        .catch(error => {
          console.error('Error deleting person:', error)
          alert(`Could not delete ${name}`)
        })
    }
  }

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const handleSearchChange = (event) => {
    console.log(event.target.value)
    setSearch(event.target.value)
  }
  
  const addPerson = (event) => {
    event.preventDefault()

    const existingPerson = persons.find(person => 
      person.name.toLowerCase() === newName.toLowerCase()
    )

    if (existingPerson) {
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        const updatedPerson = { ...existingPerson, number: newNumber }
        personService
          .update(existingPerson.id, updatedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(p => p.id === existingPerson.id ? returnedPerson : p))
            setNewName('')
            setNewNumber('')
            setGoodErrorMessage(`Updated ${newName}'s number`)
            setTimeout(() => setGoodErrorMessage(null), 5000)
          })
          .catch(error => {
            setBadErrorMessage(`Informations of ${newName} has already been deleted from the server`)
            setTimeout(() => setBadErrorMessage(null), 5000)
            setPersons(persons.filter(p => p.id !== existingPerson.id))
          })
      }
      return
    }

    const personObject = {
      name: newName,
      number: newNumber
    }

    personService.create(personObject).then((returnedPerson) => {
      setPersons(persons.concat(returnedPerson))
      setNewName('')
      setNewNumber('')
      setGoodErrorMessage(`Added ${newName}`)
      setTimeout(() => setGoodErrorMessage(null), 5000)
    })
  }
  
  return (
    <div>
      <h2>Phonebook</h2>
      <BadNotification message={baderrorMessage} />
      <GoodNotification message={gooderrorMessage}/>
      <Filter search={search} handleSearchChange={handleSearchChange}/>
      <h3>add a new</h3>
      <PersonForm addPerson={addPerson} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange}/>
      <h3>Numbers </h3>
      <Persons persons={persons} search={search} handleDelete={handleDelete}/>
    </div>
  )
}

export default App