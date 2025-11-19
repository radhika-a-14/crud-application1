
// import { BrowserRouter ,Route,Routes } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import './App.css';
import { Footer, Navbar } from './components/layout';
import Home from './pages/Home';
import { Route, Routes } from 'react-router';
import Contact from './pages/Contact';
import NotFound from './pages/Notfound';
import { EmployeeData } from './EmployeerData';
import { useEffect, useState } from 'react';

function App() {


  const [data,setData] = useState([]);
   const [firstName ,setFirstName] = useState('')
   const[lastName ,setLastName] = useState('')
    const[ age ,setAge] = useState(0);
    const [id ,setId] = useState(0);
     const[isupdate , setIsUpdate] = useState (false);
   useEffect(() =>{
    setData(EmployeeData)
   } ,[]);

   const handelEdit =(id) =>{
     const dt = data.filter(item => item.id ===id);
     if(dt!== undefined)
     {
      setIsUpdate(true);
      setId(id);
      setFirstName(dt[0].firstName);
      setLastName(dt[0].lastName);
      setAge(dt[0].age);
     }
   }
   const handelDelete =(id) =>{
    if(id>0)
    {
      if(window.confirm("Are you sure to delete this item")){
       const dt = data.filter(item => item.id!== id);
       setData(dt);
    }
  }
   }
   const handelSave =(e) => {
    let error ='';
     if(firstName === '')
      error+= 'first name is reuquired';
    if(lastName === '')
      error += 'last name is  need';
    if(age <=0)
      error += 'age is needed';
    
      if(error !== '')
      {
    e.preventDefault();
    const  dt =[...data];
    //obejct//
     const newObject = {
       id: EmployeeData.length +1,
        firstName: firstName,
        lastName: lastName,
         age:age
     }
     
  dt.push(newObject);
  setData(dt);
    }
    else{
      alert(error)
    }
    
   }
   const handelClear=() => {
    setId(0);
      setFirstName('');
      setLastName('');
      setAge('');
      setIsUpdate(false);
    
   }
   const handelUpdate=() => {
       const index = data.map((item ) =>
      {
        return item.id
      }).indexOf(id);
       const dt =[...data];
       dt[index].firstName = firstName;
       dt[index].lastName = lastName;
       dt[index].age = age;


        setData(dt);
        handelClear();

   }

  return (
     
    <BrowserRouter>
    <Navbar/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='*' element={<NotFound/>}/>
    </Routes>
    <div style={{display:'flex', justifyContent:'center', marginTop:'10px' ,marginBottom:'10px'}}>
      <div>
        <label>First Name:
          <input type='text' placeholder='Enter your first name' onChange={(e) => setFirstName(e.target.value)} value={firstName}/>
        </label>
      </div>
      <div>
        <label>Last Name:
          <input type='text' placeholder='Enter your Last name' onChange={(e) => setLastName(e.target.value)} value={lastName}/>
        </label>
      </div>
      <div>
        <label>Age:
          <input type='text' placeholder='Enter your age'onChange={(e) => setAge(e.target.value)} value={age} />
        </label>
      </div>
      <div>
      {
        !isupdate ? 
        <button className=' btn btn-primary' onClick={(e) =>handelSave(e)}>Save</button>
        :
        <button className=' btn btn-primary' onClick={() =>handelUpdate()}>update</button>
      }
      
      <button className='btn btn-danger' onClick={()=>handelClear()}>Clear</button>
      </div>
    </div>
    <table className=' table table-hover'>
                <thead>
                    <tr>
                        <td>Sr.No</td>
                        <td>Id</td>
                        <td>First Name</td>
                        <td>Last Name</td>
                        <td>age</td>
                        <td>Action</td>
                    </tr>
                </thead>
                <tbody>
                  {
                    data.map((item,index) =>{
                      return(
                        <tr key={index}>
                          <td>{index+1}</td>
                          <td>{item.id}</td>
                          <td>{item.firstName}</td>
                          <td>{item.lastName}</td>
                          <td>{item.age}</td>
                          <td>
                            <button className=' btn btn-primary' onClick={() =>handelEdit(item.id)}>Edit</button>&nbsp;
                            <button className='btn btn-danger' onClick={()=>handelDelete(item.id)}>Delete</button>
                          </td>
                        </tr>
                      )
                  })
                  }
                </tbody>
            </table>
      
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
