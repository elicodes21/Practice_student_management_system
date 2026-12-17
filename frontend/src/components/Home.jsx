//import {Link,Route,Routes} from 'react-router-dom'
import {useState,useEffect} from 'react';
import '../styles/home.css';
import api from './api';

function Home(){
    const[loading, setLoading] = useState(true)
    const [students, setStudents] = useState([])
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const[editingId, setEditingId] = useState(null); 
    
 //CRUD operations
    async function AddStudent(e){
        e.preventDefault();
       if(!name.trim() || !age.trim() || !email.trim()){
        return;
       }
        try {
            const response = await api.post('/register',{
                name: name.trim(),
                age: Number(age),
                email: email.trim()
            })
            setStudents(previousStudents => [
                ...previousStudents,
                response.data.student
            ]);
            setName('');
            setAge('')
            setEmail('')
        } catch (error) {
            console.error(error.response?.data?.message || error.message)
        }
       
           
    }

    function editStudent(student){
        setName(student.name)
        setAge(student.age)
        setEmail(student.email)
        setEditingId(student.id)
    }

     async function updateStudent(e){
        e.preventDefault();
        try {
            const response = await api.put(`/update/${editingId}`,{
                name: name.trim(),
                age: Number(age),
                email: email.trim()
            })
            setStudents(previousStudents => previousStudents.map(student =>{
            return student.id === editingId 
            ? response.data.student : student
        })
    )
    setName(''),
    setAge(''),
    setEmail(''),
    setEditingId(null)
        } catch (error) {
            console.error(error.response?.data?.message || error.message)
        }
        

    }

    async function deleteStudent(id){
        try {
            const response = await api.delete(`/delete/${id}`)
            setStudents(previousStudents => previousStudents.filter(student =>student.id !== id))
        } catch (error) {
            console.error(error.response?.data?.message || error.message)
        }
    }

    //backend intergration with CRUD operations;

    useEffect(()=>{
        const fetchStudents = async ()=>{
            try {
                const response = await api.get('/retrieve');

                setStudents(response.data);

            } catch (error) {
                console.error(error.message)
            }finally{
                setLoading(false)

            }
        }
        fetchStudents();
    },[])
    
    
    return(
        <div className='top-0 left-0 p-10'>
        
        <div className ='bg-amber-300 justify-content-center py-25 px-10 m-2 border-8 border-r-4'  >
            <h2 className='bg-green-400 '>Add student</h2>
            <form className='form' action="" onSubmit={editingId !== null ? updateStudent : AddStudent}>
            <label>Name:</label>
            <input type='text'placeholder='enter name' value={name} onChange={(e)=>setName(e.target.value)}/><br/>
            <label>Age:</label>
            <input type='number' placeholder='enter age' value={age} onChange={(e)=>setAge(e.target.value)}/><br/>
            <input type='email' placeholder='enter email' value={email} onChange={(e)=>setEmail(e.target.value)}/><br/>
            <button type="submit">
                {editingId!== null ? 'update' : 'register'}
            </button>
            </form>
        </div>
         <div>
            <h1>Elitech Practice</h1>
            {loading ? (
            <p>loading....</p>
         ):(
            students.map((student)=>(
                <div key={student.id}>
                    <h2>{student.name}</h2>
                    <p>{student.age}</p>
                    <p>{student.email}</p>
                    <button onClick={()=>editStudent(student)}>Edit</button>
                    <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                </div>
            ))
         )}
         </div>
       
         </div>
    );
}


export default Home;