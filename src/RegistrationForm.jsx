import { useState } from "react";

const initialForm = {
    name: "",
    email: "",
    age: "",
    password: "",
    confirmPassw : "",
    course: ""
};

export default function RegistrationForm() {
    const [form ,setForm] = useState(initialForm);
    
    function handleChange(e) {
        const name = e.target.name;
        const value = e.target.value;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    }
    

    return (
        <div>
            <h1>Registration Form</h1>


            <label htmlFor="name">Name</label>


            <input 
            id="name"
            type="text"
            value={form.name}
            onChange={e => setForm({
                ...form,
                name: e.target.value
            })}
             />

             <label htmlFor="email">Email</label>
             <input 
             id="email"
             type="email"
             value={form.email}
             onChange={e => setForm({
                ...form,
                email: e.target.value
             })}
              />

              <p>Name : {form.name}</p>
              <p>Email : {form.email}</p>
        </div>
    )
}