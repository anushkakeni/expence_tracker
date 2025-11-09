import React from 'react'

import { useState } from 'react';

import Chart from './Chart';
import EditExpense from './EditExpense';
import ExpenseTable from './ExpenseTable';
import AddExpense from './AddExpense';
import AddBudget from './AddBudget';
import DeleteExpense from "./DeleteExpense";
import BarGraph from './BarGraph';

export default function Dashboard({ budget, expenses, addBudget, addExpense, deleteExpense, editExpense }) {

  // ADD Budget, Expense variables
  const [showAddBudget, setShowAddBudget] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);

  //edit expense
  const [showEditExpense, setShowEditExpense] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);


  const handleEditClick = (id) => {
    const expToEdit = expenses.find(exp => exp.id === id);
    setEditingExpense(expToEdit);
    setShowEditExpense(true);
  }



  ///delete
  const [showDeleteExpense, setShowDeleteExpense] = useState(false);
  const [deleteId, setDeleteId] = useState(null);


  // Open delete modal for a specific expense
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowDeleteExpense(true);
  };

  // Confirm delete
  const handleConfirmDelete = () => {
    deleteExpense(deleteId);
    setShowDeleteExpense(false);
    setDeleteId(null);
  };



  //Totals 
  const totalExpense = expenses.reduce((sum, curr) => sum + curr.amount, 0);
  const remaining = budget - totalExpense;


  // // edit current expense
  //   const showEditExpense = showEditIndex !== null ? expenses[showEditIndex] : null;


  return (
    <>


      <div className="container">
        <h2 className="greetings">Hello, Anu</h2>

        {/* Cards */}
        <div className="summary">

          <div className="card" >
            <h4>Total Budget</h4>
            <p>₹{budget}</p>
          </div>

          <div className="card">
            <h4>Total Expense</h4>
            <p>₹{totalExpense}</p>
          </div>

          <div className="card">
            <h4>Remaining Budget</h4>
            <p>₹{remaining}</p>
          </div>

        </div>


        {/* Filters */}
        <div className='filters-action'>
          <div className="filters">
            <div className="search-box">
              <span className='search-icon'><img src="/images/search_icon.png" /></span> <input type="text" placeholder="Search "></input>
            </div>

            <button className='filter-btn'><img src="/images/allExpense_icon.png" alt="All Expense_icon" />All Expenses</button>
            <button className='filter-btn'><img src="/images/food_icon.png" alt="pizza_icon" />Food & Drinks</button>
            <button className='filter-btn'><img src="/images/shoppingicon.png" alt="shoppingicon" />Groceries</button>
            <button className='filter-btn'><img src="/images/travel_icon.png" alt="travel_icon" />Travel</button>
            <button className='filter-btn'><img src="/images/health_icon.png" alt="health_icon" />Health</button>

            <button className="action-btn btn-add-budget" onClick={() => setShowAddBudget(true)}>+ Add Budget</button>
            <button className="action-btn btn-add-expense" onClick={() => setShowAddExpense(true)}>+ Add Expense</button>

          </div>

        </div>

        <div className='display-action'>
          <div className='display-chart'>
            <div className='chart-box'>
              <h2>Expense Charts</h2>

              <div className="chart-sect">
                <ul className="legend">
                  <li><span className="color travel"></span> Travel</li>
                  <li><span className="color groceries"></span> Groceries</li>
                  <li><span className="color food"></span> Food & Drink</li>
                  <li><span className="color health"></span> Heal</li>
                </ul>

                {/* Charts */}
                <div className="chart-wrapper">
                  <Chart />
                </div>

              </div>
            </div>

            {/* BarGraph */}
            {/* <div className='bar-box'>
              <h2>Expenses Tracker</h2>
              <div className='bar-sect'>
                <div className="chart-wrapper"> */}
            {/* <BarGraph expenses={expenses} />   ✅ pass expenses */}
            {/* </div>
              </div>
            </div> */}

            <div className="bar-box">
              <h2 className="bar-title">Expenses Tracker</h2>
              <BarGraph expenses={expenses} />
            </div>


          </div>

          <div className='display-table'>
            {/* Expense Table */}
            <ExpenseTable
              expenses={expenses}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick} // pass function to open delete modal
            />

          </div>

        </div>
      </div>

      {/* Modals to open pop up window */}


      {/* Render or opens  AddBudget, AddExpense, DeleteExpense only when needed button is clicked */}
      {showAddBudget && <AddBudget onClose={() => setShowAddBudget(false)} addBudget={addBudget} />}

      {showAddExpense && <AddExpense onClose={() => setShowAddExpense(false)} addExpense={addExpense} />}


      {/*  {showEditExpense && ( <EditExpense expenses={showEditExpense} index={showEditIndex} editExpense={editExpense} onClose={() => setEditingIndex(null)} /> )} */}
      {showEditExpense && (
        <EditExpense
          expense={editingExpense}
          editExpense={editExpense} // callback from App.jsx
          onClose={() => setShowEditExpense(false)}
        />
      )}

      {showDeleteExpense && <DeleteExpense onClose={() => setShowDeleteExpense(false)} onDelete={handleConfirmDelete} />}



    </>
  )
}
