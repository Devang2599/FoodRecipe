import React from 'react'

function Modal({children, onClose}) {
  return (
    <div>
      <div class="fixed inset-0 z-9 h-screen w-full bg-black/75" onClick={onClose}></div>
        <dialog class="fixed top-[30%] left-[30%] z-50 w-[40%] rounded-md p-8 border-0 backdrop:bg-black/75" open>
            {children}
        </dialog>  
    </div>
  )
}

export default Modal
