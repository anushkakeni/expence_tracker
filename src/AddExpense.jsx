import React from 'react';
import { useState } from 'react';

export default function AddExpense({ onClose, addExpense }) {
    const [name, setName] = useState("");
    const [date, setDate] = useState("");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !date || !category || !amount) {
            alert("Plese fill in all fields");
            return;
        }

        if(parseFloat(amount)<=0){
            alert("Amount must be greater than 0");
        }

        const newExpenses = {
            id: Date.now(), name, date, category, amount: parseFloat(amount), date,
        };

        addExpense(newExpenses); // send to App.jsx
        alert(` ₹ ${amount} added`);

        // reset form
        setName("");
        setDate("");
        setCategory("");
        setAmount("");
        onClose();

    }

    return (
        <>
          
            <div className="addexpense">
                <div className="addexpense-box">
                    <div className="addexpense-header">
                        <h3>Add Expense</h3>
                        <button className='close-btn' onClick={onClose}>✖</button>
                    </div>
                    <form className="addexpense-form" onSubmit={handleSubmit}>
                        <label>Expense Name<span className="req">*</span></label>
                        <input type="text" placeholder="Expense name" onChange={(e) => setName(e.target.value)} value={name}></input>

                        <label>Date<span className="req">*</span></label>
                        <input name="date" type="date" placeholder="dd/mm/yyyy" onChange={(e) => setDate(e.target.value)} value={date}></input>


                        <label>Category<span className="req">*</span></label>
                        <select id="category" onChange={(e) => setCategory(e.target.value)} value={category}>
                            <option value="">Select</option>
                            <option value="Movie">Movie</option>
                            <option value="Travel">Travel</option>
                            <option value="Food">Food</option>
                            <option value="Clothes">Clothes</option>
                        </select>

                        <label>Amount<span className="req">*</span></label>
                        <input type="number"  placeholder="Enter Amount" onChange={(e) => setAmount(e.target.value)} value={amount}></input>



                        <button type="submit" className="addexpense-submit">
                            + Add Expense
                        </button>
                    </form>
                </div>
            </div>






        </>
    )
}
