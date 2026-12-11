import { useState } from "react";

function AddStudentForm({ onAdd }) {
    const [form, setForm] = useState({name: "", age: ""});
    const [ageErrorText, setAgeErrorText] = useState("");

    function handleChange(e) {
        // console.log(e.type, e.target.tagName);
        setForm(form => ({ ...form, [e.target.name]: e.target.value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        // console.log(e.type, e.target.tagName);
        if (form.name.trim() === "" || form.age.trim() === "" || isNaN(form.age)) {
            console.log(ageErrorText);
            return;
        }

        if (Number(form.age) < 1 || Number(form.age) > 120) {
            setAgeErrorText("Age must be between 1 and 120 years");
            return;
        }
        else
            setAgeErrorText("");

        onAdd(form.name, form.age);
        setForm({ name: "", age: "" });
        setAgeErrorText("");
    }
    function handleClear() {
        setForm({ name: "", age: "" });
        setAgeErrorText("");
    }

    return <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="form_name" className="actions">Name: </label>
        <div className="form_group">
            <input type="text" id="form_name" name="name" className="actions" value={form.name} onChange={handleChange} />
        </div>

        <label htmlFor="form_age" className="actions">Age: </label>
        <div className="form_group">
            <input type="text" id="form_age" name="age" className="actions" value={form.age} onChange={handleChange} />
            {ageErrorText && <p className="error_message">{ageErrorText}</p>}
        </div>

        <input type="submit" className="btn-small" name="submit" value="submit" />
        <button type="button" className="btn-small" onClick={() => handleClear()}>clear</button>
    </form>;
}

export default AddStudentForm;