//import {Link,Route,Routes} from 'react-router-dom'
import {useState,useEffect} from 'react'
import '../styles/home.css'

function Home(){
    const initialStudents = [
        {id:1, name:'elisa', age:23},
        {id:2, name:'james',age: 25},
        {id:3, name:'benon',age:20},
        {id:4, name:'ruth',  age:21},
        {id:5, name:'elia', age:19}

        ];  
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const[editingId, setEditingId] = useState(null); 
    const [students, setStudents] = useState(()=>{
            const saved =localStorage.getItem('students')
             return saved ? JSON.parse(saved) : initialStudents;
        });
        useEffect(()=>{
            localStorage.setItem('students',JSON.stringify(students));
        },[students])
     
    function IncreaseAge(id){
       setStudents(students.map((student)=>{
        if(student.id === id){
           //student.age = student.age +1;
           return {...student, age: student.age + 1}
        }else{
            return student;
        }
       }))
    }

    function decreaseAge(id){
        setStudents(students.map((student)=>{
            if(student.id === id){
                return{...student, age: student.age - 1}
            }else{
                return student;
            }
        }))
    }
 
    function AddStudent(e){
        e.preventDefault();

        if(!name.trim()||!age.trim()){
            return;
        }
        const newStudent ={
            id: Date.now(),
            name: name.trim(),
            age: Number(age)
        }

        setStudents(previousStudents => [...previousStudents, newStudent]),
        setName(''),
        setAge('')
    }

    function editStudent(student){
        setName(student.name)
        setAge(student.age)
        setEditingId(student.id)
    }

    function updateStudent(e){
        e.preventDefault();
        setStudents(previousStudents => previousStudents.map(student =>{
            return student.id === editingId 
            ? {...student, name: name,
                age:Number(age)
            }: student
        }))

    }

    function deleteStudent(id){
        setStudents(previousStudents => previousStudents.filter(student =>student.id !== id))
    }
    
    
    return(
        <div className='top-0 left-0 right-0 bottom-0 bg-gradient-to-r from-blue-500 to-purple-500  p-10'>
        
        <div className ='bg-amber-300 justify-content-center py-25 px-10 m-2 border-8 border-r-4'  >
            <h2 className='bg-green-400 '>Add student</h2>
            <form className='form' action="" onSubmit={ editingId !== null ? updateStudent : AddStudent}>
            <label>Name:</label>
            <input type='text'placeholder='enter name' value={name} onChange={(e)=>setName(e.target.value)}/><br/>
            <label>Age:</label>
            <input type='number' placeholder='enter age' value={age} onChange={(e)=>setAge(e.target.value)}/><br/>
            <button type="submit">{editingId !== null ? 'update': 'Add'}</button>
            </form>
        </div>
         <div>
            <h1>Elitech Practice</h1>
          {students.map((student)=>(
            <div key={student.id}>
            <h2>{student.name} </h2>
            <p >{student.age}</p>
            <button onClick={()=>IncreaseAge(student.id)}>Increase age</button>
            <button onClick={()=>deleteStudent(student.id)}>Delete</button>
            <button onClick={()=>decreaseAge(student.id)}>Decrease age</button>
            <button onClick={()=> editStudent(student)}>Edit</button>
            </div>
            

          ))}
         </div>
         </div>
    );
}

export default Home;