import React from 'react'
import { useState } from 'react';

export default function ExpenseTable({ expenses, onDelete, onEdit }) {

  return (
    <div className='table-container'>
      <table className='expense-table'>
        <thead>
          <tr>
            <th>Sr.</th>
            <th>Expense</th>
            <th>Amount</th>
            <th>Edit / Delete</th>
          </tr>
        </thead>

        <tbody>
          {expenses.length === 0 ? (<tr>
            <td> "No expenses added yet"</td>
          </tr>) : (expenses.map((exp, index) => (
            <tr key={exp.id}>
              <td>{index + 1}</td>
              <td>Expense on {exp.name}</td>
              <td>{exp.amount.toFixed(2)}</td>
              <td>
                <button onClick={() => onEdit(exp.id)} className="btn-edit">Edit</button>
                <button onClick={() => onDelete(exp.id)}  className="btn-delete">Delete</button>
              </td>
            </tr>
          ))
          )}
        </tbody>
      </table>
    </div>
  )
}


// deleteExpense(exp.id)

//   AddExpense form →
// creates newExpense →
// sends to App.jsx →
// updates expenses →
// stored in localStorage →
// Dashboard gets updated props →
// ExpenseTable displays them.
