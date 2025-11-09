import React from 'react'
import { useState } from 'react';

export default function EditExpense({expense, editExpense, onClose}) {

    const [name, setName] = useState(expense.name || "");
    const [date, setDate] = useState(expense.date || "");
    const [category, setCategory] = useState(expense.category || "");
    const [amount, setAmount] = useState(expense.amount || "");


    // const handleExpenseNameChange = (e) => {
    //     setName(e.target.value);
    // }

    // const handleDateChange = (e) => {
    //     setDate(e.target.value);
    // }

    // const handleSelectChange = (e) => {
    //     setCategory(e.target.value);
    // }

    // const handleAmountChange = (e) => {
    //     setAmount(e.target.value);
    // }



    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !date || !category || !amount) {
            alert("Plese fill in all fields");
            return;
        }

        if (parseFloat(amount) <= 0) {
            alert("Amount must be greater than 0");
        }


        editExpense(expense.id, { name, date, category, amount: Number(amount) });

        // reset form
        setName("");
        setDate("");
        setCategory("");
        setAmount("");

        onClose();
    };


return (
    <>
        <div className="editexpense">
            <div className="editexpense-box">
                <div className="editexpense-header">
                    <h3>Add Expense</h3>
                    <button className='close-btn' onClick={onClose}>✖</button>
                </div>
                <form className="editexpense-form" onSubmit={handleSubmit}>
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
                    <input type="number" placeholder="Enter Amount" onChange={(e) => setAmount(e.target.value)} value={amount}></input>



                    <button type="submit" className="addexpense-submit">
                        + Edit Expense
                    </button>
                </form>
            </div>
        </div>




    </>
)

}