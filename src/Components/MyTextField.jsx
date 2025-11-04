/*import { useState } from "react";
export function MyTextField(){


const [firstName,setFirstName]=useState("");
const [lastName,setlastName]=useState("");
const [email,setEmail]=useState("");
const [contact,setContact]=useState("");
const [gender,setGender]=useState("girl");
const [lan,setLan]=useState({
    English:true, Arabic:false, french:false
});

function  handleChange(e){
firstName:e.target.value;

};/*
function  handleChangeLast(e){
lastName:e.target.value;

};
function  handleChangeEmail(e){
email:e.target.value;

};
function  handleChangeContact(e){
contact:e.target.value;

};
function  handleChangeGender(e){
gender:e.target.value;

};
function  handleChangeLan(e){
lan:e.target.value;

};
return(
    <div>
<input type="text" onChange={(e)=>firstName(e.target.value)} placeholder="Enter your first Name"></input>

    </div>
)
*/
/*

import { useState } from "react";
export  function  MyTextField(){

    const [formData,setFormData]=useState({
firstName:"", 
lastName:"",
email:"",
contact:"",
gender:"famele",
subject:"",
resum:null
,url:"",
choice:"english",
about:""



    });
    const handleChange=(e)=>{
const{name,value,type,files}=e.target;

setFormData({
    ...formData,
 [name]: type === 'file' ? files[0] : value,
})};



const handleReset = () => {
  setFormData({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    gender: '',
    subject: '',
    resume: null,
    url: '',
    choice: '',
    about: '',
  });
};
function handleSumbit(e){
e.preventDefault();
console.log('Form Sumbitted',formData);
alert('Form submitted successfully!');
};

return(<>
<form onSubmit={handleSumbit} className="form-container" >
    <label > First Name</label>
<input type="text" placeholder="Enter first name:" onChange={handleChange()} value={formData.firstName} required />

<label > last Name</label>
<input type="text" placeholder="Enter last name:" onChange={handleChange()} value={formData.lastName} required />


<label > Email</label>
<input type="email" placeholder="Enter Emial:" onChange={handleChange()} value={formData.email} required />

<label for="your-contact"> Contact</label>
<input type="number" placeholder="Number:" onChange={(e)=>handleChange(e.target.value)} value="your-contact" required />

<div>
    <label>Gender <br></br></label>
<input type="radio" name="gender" value="Male" onChange={handleChange} />
<label><input type="radio" name="gender" value="Female" onChange={handleChange} /> Female</label>
        <label><input type="radio" name="gender" value="Other" onChange={handleChange} /> Other</label>
      

</div>

<div>

<label>Your best Subject</label><br />
        <label><input type="checkbox" name="subject" value="English" onChange={handleChange} /> English</label>
        <label><input type="checkbox" name="subject" value="Maths" onChange={handleChange} /> Arabic</label>
        <label><input type="checkbox" name="subject" value="Physics" onChange={handleChange} /> French</label>
</div>


<div>
    <label>Upload Resume :</label>
    <input type="file" name="resume" onChange={handleChange}></input>
</div>

<input type="url" name="url" placeholder="Enter URL" value={formData.url} ></input>
      
      <select name="choice" value={formData.choice} onChange={handleChange}>
<option value="">select your Ans1</option>
<option value="option1">chioce1</option>
<option value="option2">chioce2</option>

      </select>
      <textarea name="about" placeholder="About your self" value={formData.about} onChange={handleChange}></textarea>

<div className="btn">  
<button onClick={handleSumbit} >SUMBIT</button>
<button onClick={handleReset} >RESET</button>


</div>
</form>
</>)



}; //end <function></function>


*/


import React, { useState } from 'react';

function MyTextField  () {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    gender: '',
    subject: '',
    resume: null,
    url: '',
    choice: '',
    about: '',
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'file' ? files[0] : value,
    });
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      contact: '',
      gender: '',
      subject: '',
      resume: null,
      url: '',
      choice: '',
      about: '',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="form-container" style={styles.form}>
      <h2 style={styles.header}>Form in React</h2>

      <input type="text" name="firstName" placeholder="Enter First Name" value={formData.firstName} onChange={handleChange} required />
      <input type="text" name="lastName" placeholder="Enter Last Name" value={formData.lastName} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} required />
      <input type="text" name="contact" placeholder="Enter Mobile number" value={formData.contact} onChange={handleChange} required />

      <div>
        <label>Gender*</label><br />
        <label><input type="radio" name="gender" value="Male" onChange={handleChange} /> Male</label>
        <label><input type="radio" name="gender" value="Female" onChange={handleChange} /> Female</label>
        <label><input type="radio" name="gender" value="Other" onChange={handleChange} /> Other</label>
      </div>

      <div>
        <label>Your best Subject</label><br />
        <label><input type="checkbox" name="subject" value="English" onChange={handleChange} /> English</label>
        <label><input type="checkbox" name="subject" value="Maths" onChange={handleChange} /> Maths</label>
        <label><input type="checkbox" name="subject" value="Physics" onChange={handleChange} /> Physics</label>
      </div>

      <div>
        <label>Upload Resume*</label>
        <input type="file" name="resume" onChange={handleChange} />
      </div>

      <input type="url" name="url" placeholder="Enter URL" value={formData.url} onChange={handleChange} />

      <select name="choice" value={formData.choice} onChange={handleChange}>
        <option value="">Select your Ans</option>
        <option value="option1">Choice 1</option>
        <option value="option2">Choice 2</option>
      </select>

      <textarea name="about" placeholder="About your self" value={formData.about} onChange={handleChange}></textarea>

      <div style={styles.buttonGroup}>
        <button type="button" onClick={handleReset} style={styles.reset}>Reset</button>
        <button type="submit" style={styles.submit}>Submit</button>
      </div>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: '400px',
    margin: '0 auto',
    background: '#f8f8f8',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  header: {
    textAlign: 'center',
    color: 'green',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  reset: {
    backgroundColor: '#38b2ac',
    color: 'white',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
  },
  submit: {
    backgroundColor: '#48bb78',
    color: 'white',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
  },
};

export default MyTextField;
