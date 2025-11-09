import React from 'react'

import { useState } from 'react';

export default function AddBudget({ onClose, addBudget }) {

    const [inputBudget, setInputBudget] = useState("");


    const handleChange = (e) => { setInputBudget(e.target.value); }

    const handleSubmit = (e) => {
        e.preventDefault();



        addBudget(parseFloat(inputBudget));   //convert to number
        alert("Budget Added");
        setInputBudget("");  //reset input

    }

    return (
      
        <div className="addbudget">
            <div className="addbudget-box">
                <div className="addbudget-header">
                    <h3>Add Budget</h3>
                    <button className='close-btn' onClick={onClose}>✖</button>
                </div>
                <form className="addbudget-form"  onSubmit={handleSubmit}>
                    <label>
                        Amount<span className="req">*</span>
                    </label>
                    <input
                        type="number"
                        placeholder="Enter Amount"
                        value={inputBudget}
                        onChange={handleChange}
                    />
                    <button type="submit" className="addbudget-submit">
                        + Add Budget
                    </button>
                </form>
            </div>
        </div>




    );
}
