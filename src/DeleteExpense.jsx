import React from 'react'

export default function DeleteExpense({ onClose, onDelete, deleteExpense }) {
  return (
    // <div className="delete-modal">
    //   <div className="delete-box">
    //     <h3>Delete Expense</h3>
    //     <p>Are you sure you want to delete this expense?</p>

    //     <div className="delete-actions">
    //       <button className="btn-cancel" onClick={onClose}>
    //         Cancel
    //       </button>
    //       <button className="btn-delete" onClick={onDelete}>
    //         Delete
    //       </button>
    //     </div>
    //   </div>
    // </div>

    <div className="delete-window">
      <div className='delete-box'>
        <div className='delete-icon'>
          <img src="/images/delete_icon.png" alt />
        </div>

        <div className="delete-header">
          <h2>Are you sure</h2>
          <p>You wont be able to revert this</p>
        </div>

        <div className="delete-action">
          <button className="expense-cancel" onClick={onClose} >Cancel</button>
          <button className="expense-delete" onClick={onDelete} >Delete</button>
        </div>

      </div>
    </div>

  )
}
