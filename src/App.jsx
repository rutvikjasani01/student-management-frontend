import { useEffect, useState } from "react"
import "./App.css"
import axios from "axios"

function App(){

  // call API using code

  const [students, setStudents] = useState([])  
  const [id,setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [isEdit,setIsEdit] = useState(false)
  const [editId,setEditId] = useState(0)
  const BASE_URL = 'https://student-management-backend-w1g7.onrender.com'


    // -> at initially it has empty lsit after fatch data from API it will store in that list

  // const[Age, setAge] = useState(0)
  // setAge(24)  // function is used to set value of varaible

    // 'await' will wait untill data will come through API. bacuse of this line compiler will wiat for response.
    // 'async' will run that function seperately like parallel execution with exectution of main project
  async function fatchAllStudents() {
    const response = await axios.get(`${BASE_URL}/students`) // it will call API in backend
    const result = response.data  
    setStudents(result)
    
  }

    // useEffect(function,array)  ==> syntax of useEffect function
    useEffect(() => {
      fatchAllStudents()
    } , [])

  function saveId(event){ // take parameter from where it is called
          // console.log(event.target.value)
    setId(event.target.value)

  }
   function saveName(event){ // take parameter from where it is called
    // console.log(event.target.value)
    setName(event.target.value)

  }
   function saveCourse(event){ // take parameter from where it is called
    // console.log(event.target.value)
    setCourse(event.target.value)

  }

  async function submitForm(){
    if(isEdit){
      const response = await axios.put(`${BASE_URL}/students/${editId}`, {id:id , name:name , course:course} )  // it will convert data into JSON formate
      window.alert(response.data.detail)
    } else {
      const response = await axios.post(`${BASE_URL}/students`, {id:id , name:name , course:course} )  // it will convert data into JSON formate
      window.alert(response.data.detail)
    }

  }

  function editData(s){
    // put data from row to text-box
    // value attribute store data when we enter value into text box

    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)

  }

  async function deleteData(id){
    const response = await axios.delete(`${BASE_URL}/students/${id}` )  
    window.alert(response.data.detail)
    // after delete row, row will deleted from database but still see in UI but after refresh page it will remove from UI
    // ==> it is called re-rendring
    //     ````````````````````````


    fatchAllStudents()

  }

  return (
    <div className='container'>
      <h1>Student Management System</h1>

      <form className="student-form">
        <p>Enter ID :- <input type="number" placeholder="ID" onChange={saveId} value={id}></input></p>
        <p>Enter Name :- <input type="text" placeholder="NAME" onChange={saveName} value={name}></input></p>
        <p>Enter Course :- <input type="text" placeholder="COURSE" onChange={saveCourse} value={course}></input></p>

        <button onClick={submitForm}>{isEdit ? "Update" : "Submit"}</button>

        <p></p>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>COURSE</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          { students.map( (s) => {
            return (
              //extra added :- "key={s.id}"
              <tr key={s.id}>    
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td><button className="edit-btn" onClick={() => {editData(s)}}>Edit</button></td>
                <td><button className="delete-btn" onClick={() => {deleteData(s.id)}}>Delete</button></td>
              </tr>
            )
          }) }
        </tbody>

      </table>

    </div>
  )
}



export default App