const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(cors());

app.use(express.json());

pool.query('SELECT NOW()',(err,result)=>{
    if(err){
        console.log('database failed');
    }else{
        console.log('database connected👍');
        console.log(result.rows[0]);
    }
});

//retrieving or reading
app.get('/retrieve',async(req,res)=>{
    try {
        const result = await pool.query(
            'SELECT * FROM students ORDER BY id ASC'
        );
        res.status(200).json(result.rows)
        } catch (error) {
        console.error(error.message);
         res.status(500).json({message:'failed to retrieve students'})
    }
});

app.post('/register',async(req,res)=>{
    const{name,age,email} = req.body;
    if(typeof name !== 'string' || !name.trim()){
    return    res.status(400).json({
            message:'name  required'
        });
    }
    if(typeof email !=='string' || !email.trim()){
     return   res.status(400).json({
            message:'email required'
        });
    }
    const studentAge = Number(age);
    if(!Number.isInteger(studentAge) || studentAge <= 0){
      return  res.status(400).json({
            message:'age should be positive'
        });
    };
   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email.trim())){
        return res.status(400).json({
            message:'provide valid email address'
        })
    
    }
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    try{
     const existQuery= await pool.query('SELECT * FROM students WHERE email=$1',[cleanEmail])
     if(existQuery.rows.length>0)
        return res.status(409).json({
           message:'student already exists'
        });

      const result = await pool.query('INSERT INTO students(name,age,email) VALUES($1,$2,$3) RETURNING *',
        [cleanName,studentAge,cleanEmail])
      res.status(201).json({
        message:'student registered',
        student: result.rows[0]   
    });
    }catch (error) {
        console.error(error.message)
        if(error.code === '23505'){
            return res.status(409).json({
                message:'student email already exists'
            });
        }
        return res.status(500).json({
            message:'database failed'
        });
    }
 
});

//update students
app.put('/update/:id',async(req,res)=>{
    const {id} = req.params;
    const{name,age,email} = req.body;
    if(typeof name !== 'string' || !name.trim()){
        return res.status(400).json({
            message: 'name required'
        });
    };
    const studentAge = Number(age);
    if(!Number.isInteger(studentAge) || studentAge<1 || studentAge>100){
        return res.status(400).json({
            message: 'age must be a positive integer'
        });
    };
     if(typeof email !== 'string'|| !email.trim()){
        return res.status(400).json({
            message: 'enter valid email'
        });
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email.trim())){
        return res.status(400).json({
            message: 'email must be valid'
        })
    }
     const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    try {
        const existanceQuery = await pool.query('SELECT * FROM students WHERE id=$1',[id])
        if(existanceQuery.rows.length===0)
            return res.status(404).json({
        message:'student not found'
            });

            const result = await pool.query('UPDATE students SET name=$1,age=$2,email=$3 WHERE id=$4 RETURNING *',
              [cleanName, studentAge,cleanEmail,id]  
            );
            res.status(200).json({
                message:'student updated',
                student: result.rows[0]
            });
    } catch (error) {
        console.error(error.message);
        if(error.code =='23505'){
            return res.status(409).json({
                message: 'student email conflict'
            });
        }
        res.status(500).json({
            message: 'database failed'
        });
    }

});

//delete
app.delete('/delete/:id', async(req,res)=>{
    const {id} = req.params;
    try {
       /*  const existanceQuery = await pool.query('SELECT * FROM students WHERE id=$1',[id]);
        if(existanceQuery.rows.length===0)
        return res.status(404).json({
            message:'student not found'
        }); */
        const result = await pool.query('DELETE FROM students WHERE id=$1 RETURNING *',[id]);
        if(result.rows.length===0){
           return res.status(404).json({
           message:'student not found'
        })
        }
       
        res.status(200).json({
            message:'student deleted',
            student:result.rows[0]
        })

    } catch (error) {
        console.error(error.message)
        res.status(500).json({
            message:'database failed'
        });
    }
});

app.listen(3000,()=>{
    console.log('server is running on port 3000😒')
});