import React, { useState, useEffect } from 'react';
import './App.css';
import Header from "./Header"
import Dashboard from './Dashboard';


function App() {

  //EXPENSES in local storage
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);


  //add new wxpense from addExpense.jsx in app.jsx
  const addExpense = (newExpenses) => {
    setExpenses((prev) => [...prev, { id: Date.now(), ...newExpenses }]);
  };




  //BUDGET in localstorage
  const [budget, setBudget] = useState(() => {
    return parseFloat(localStorage.getItem('budget')) || 0;
  });

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  const addBudget = (amount) => setBudget(amount);




  //Edit Expense
  // const editExpense = (index, updatedExpense) => {
  //   const newExpenses = [...expenses];
  //   newExpenses[index] = updatedExpense;
  //   setExpenses(newExpenses);
  // };

  // EDIT EXPENSE by id
  const editExpense = (id, updatedExpense) => {
    setExpenses(expenses.map(exp => exp.id === id ? { ...exp, ...updatedExpense } : exp));
  };


  //Delete Expense
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };





  return (
    <>
      <Header />
      <Dashboard
        budget={budget}
        expenses={expenses}
        addBudget={addBudget}
        addExpense={addExpense}
        editExpense={editExpense}
        deleteExpense={deleteExpense}


      />



    </>
  )
}

export default App
