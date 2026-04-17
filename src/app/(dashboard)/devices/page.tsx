"use client"
import React, { useEffect, useState } from 'react'
import styles from "./user-management.module.css"
import { Eye, Key, KeyRound, Pencil, Plus, Search, SquarePen, Trash, X } from 'lucide-react';

const tableHeaders = [
  { header: 'NAME' , key : "name"},
  { header: 'EMAIL' , key : "email"},
  { header: 'ADDED BY' , key : "addedBy"},
  { header: 'PERMISSIONS' , key : "permissions"},
  { header: 'CREATED AT' , key : "createdAt"}, 
  { header: 'ACTIONS' , key : "actions"},
]

const permissionKeyMapping = {
  CUSTOMER_VIEWER: 'Customer Viewer',
  IAM_ADMIN: 'IAM Admin',
  DEVICE_VIEWER: 'Device Viewer',
  DEVELOPER: 'Developer',
  FACTORY_UER: 'Factory User',
}

interface User {
  id: number;
  name: string;
  email: string;
  addedBy: string;
  permissions: string;
  createdAt: string;
  actions: string;
}

const DeviceManagement = (count = 10) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState<{
    isOpen: boolean;
    type: "addUser" | "editUser" | "deleteUser" | "resetPassword" | null;
    user: User | null;
  }>({
    isOpen: false,
    type: null,
    user: null
  });

   const generateRandomUSers = (count = 10) =>{
    const names = ["John Doe" , "Jane Smith" , "Bob Johnson" , "Alice Williams" , "Charlie Brown" , "Diana Prince" , "Ethan Hunt" , "Fiona Gallagher" , "George Costanza" , "Hannah Montana","Aditya", "Rahul", "Amit", "Neha", "Priya", "Rohit"];
    const addedBy = ["John Doe" , "Jane Smith" , "Bob Johnson" , "Alice Williams" , "Charlie Brown" , "Diana Prince" , "Ethan Hunt" , "Fiona Gallagher" , "George Costanza" , "Hannah Montana"];
    const permissions = ["admin" , "user" , "editor" , "viewer" , "contributor" , "manager" , "owner" , "guest" , "superadmin" , "superadmin"];
     
    return Array.from({length : count} , (_ , idx) =>({
      id : idx + 1,
      name : names[Math.floor(Math.random() * names.length)],
      email : `user${idx +1}@gmail.com`,
      addedBy : addedBy[Math.floor(Math.random() * addedBy.length)],
      permissions : permissions[Math.floor(Math.random() * permissions.length)],
      createdAt : new Date().toLocaleDateString(),
      actions : ""
    }))
   }

   const renderPermissionCheckboxes = (selectedPermissions : string[] , setSelectedPermissions: (val : string[]) => void) =>{
      const allPermissions = Object.values(permissionKeyMapping);
      
      const handleChange = (permission : string) =>{
        if(selectedPermissions.includes(permission)){
           setSelectedPermissions( selectedPermissions.filter(p => p !== permission))

        }
        else{
          setSelectedPermissions([...selectedPermissions , permission]);
        }
      }

      return (
        <div className={styles.permissionsContainer}>
          {
            allPermissions.map( permission => (
              <label key={permission} className={`${styles.permissionCheckbox} ${selectedPermissions.includes(permission) ? styles.selected : ''}`}>
                <input type="checkbox" value={permission} checked={selectedPermissions.includes(permission)} onChange={() => handleChange(permission)}/>
                {permission}
              </label>
            ))
          }
        </div>
      )
   }

  useEffect(()=>{
    const fakeData = generateRandomUSers(100);
    setUsers(fakeData);

  },[])


  const openAddUserModal = () =>{
    setModalOpen({
      isOpen : true,
      type : "addUser",
      user : null
    })
  }

  const openEditUserModal = (user: User) =>{
    setModalOpen({
      isOpen : true,
      type : "editUser",
      user : user
    })
  }

  const openDeleteUserModal = (user: User) =>{
    setModalOpen({
      isOpen : true,
      type : "deleteUser",
      user : user
    })
  }

  const openResetPasswordModal = (user: User) =>{
    setModalOpen({
      isOpen : true,
      type : "resetPassword",
      user : user
    })
  }

  const closeModal = () =>{
    setModalOpen({
      isOpen : false,
      type : null,
      user : null
    })
  }

  return (
    <>
      <div className={styles.mainContainer}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>User Management</h1>
        </div>
        
        <div className={styles.bgCard}>
          <div className={styles.usersTableHeader}>
            <h2>App Users</h2>
            <div className={styles.tableControls}>
              <div className={styles.searchBox}>
                <Search />
                <input type="text" placeholder='Search app users...' id='search'/>
              </div>
              {/* <div className={styles.buttonsContainer}> */}
                  <button className={styles.searchButton}>
                    <Search />
                    Search
                  </button>
                  <button className={styles.searchButton} onClick={openAddUserModal}>
                    <Plus />
                    Add New User
                  </button>
              {/* </div> */}
            </div>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.usersTable}>
              <thead>
                <tr>
                  {
                    tableHeaders.map((colHeader)=> (
                      <th key={colHeader.key}>{colHeader.header}</th>
                    ))
                  }
                </tr>
              </thead>
              <tbody id={styles.usersTableBody}>
                {/* Table Body */}
                {
                  users.map((user)=>{
                    return (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.addedBy}</td>
                        <td>{user.permissions}</td>
                        <td>{user.createdAt}</td>
                        <td className={styles.actionsCell}>
                          <button className={styles.editButton} onClick={() => openEditUserModal(user)}>
                            Edit User
                            <SquarePen />
                          </button>
                          <button className={styles.deleteButton} onClick={() => openDeleteUserModal(user)}>
                            Delete User
                            <Trash />
                          </button>
                          <button className={styles.resetPasswordButton} onClick={() => openResetPasswordModal(user)}>
                            Reset Password
                            <KeyRound />
                          </button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </div>
        
        </div>
        
      </div>
      
      {
        modalOpen.isOpen && (
        <div id={styles.userModal}>
          <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <h2 className={styles.modalTitle}>
                   {modalOpen.type === "addUser" && "Add New User"}
                   {modalOpen.type === "editUser" && "Edit User"}
                   {modalOpen.type === "deleteUser" && "Delete User"}
                   {modalOpen.type === "resetPassword" && "Reset Password"}
                </h2>
                
                <button className={styles.closeButton} onClick={() => closeModal()}>
                    <X />
                </button>
              </div>
              <div className={styles.modalBody}>
                { 
                modalOpen.type === "addUser" && (
                   <div className={styles.formContainer}>
                     <div className={styles.formGroup}>
                       <label htmlFor="name">Name</label>
                       <input type="text" id="name" placeholder='Enter your name' />
                     </div>
                     <div className={styles.formGroup}>
                       <label htmlFor="email">Email ID</label>
                       <input type="email" id="email" placeholder='Enter your email' />
                     </div>
                     <div className={styles.formGroup}>
                       <label htmlFor="permissions">Permissions</label>
                       {
                           renderPermissionCheckboxes(selectedPermissions , setSelectedPermissions)
                       }
                     </div>
                      <div className={styles.formGroup}>
                       <label htmlFor="password">Password</label>
                       <input type="password" id="password" placeholder='Enter your password' />
                     </div>
                      <div className={styles.formGroup}>
                       <label htmlFor="password">Confirm Password</label>
                       <input type="password" id="password" placeholder='Enter your password' />
                     </div>
                   </div>
                )}

                { 
                   modalOpen.type === "editUser" && (
                   <div className={styles.formContainer}>
                     <div className={styles.formGroup}>
                       <label htmlFor="name">Name</label>
                       <input type="text" id="name" placeholder='Enter your name' />
                     </div>
                     <div className={styles.formGroup}>
                       <label htmlFor="email">Email ID</label>
                       <input type="email" id="email" placeholder='Enter your email' />
                     </div>
                     <div className={styles.formGroup}>
                       <label htmlFor="password">Password</label>
                       <input type="password" id="password" placeholder='Enter your password' />
                     </div>
                     <div className={styles.formGroup}>
                       <label htmlFor="permissions">Permissions</label>
                       <input type="text" id="permissions" placeholder='Enter your permissions' />
                     </div>
                     <div className={styles.formInfo}>
                       <p>Added By</p>
                       <p>John Doe</p>
                     </div>
                   </div>
                )}

                { 
                  modalOpen.type === "deleteUser" && (
                   <div className={styles.formContainer}>
                     <div className={styles.formGroup}>
                       <p>Are you sure you want to delete this user?</p>
                     </div>
                   </div>
                )}

                {
                 modalOpen.type === "resetPassword" && (
                   <div className={styles.passwordSection}>
                     <div className={styles.formGroup}>
                       <label htmlFor="newPassword">New Password</label>
                       <div className="passwordInputWrapper">
                         <input type="password" id="newPassword" placeholder='Enter your new password' />
                         <button type="button">
                           <Eye />
                         </button>
                       </div>
                     </div>
                     <div className={styles.formGroup}>
                       <label htmlFor="confirmPassword">Confirm Password</label>
                       <div className="passwordInputWrapper">
                         <input type="password" id="confirmPassword" placeholder='Confirm your new password' />
                         <button type="button">
                           <Eye />
                         </button>
                       </div>
                     </div>
                   </div>
                )}
              </div>
              <div className={styles.modalFooter}>
                {/* Modal Footer */}
                { modalOpen.type === 'addUser' && (
                  <div className={styles.buttonContainer}>
                    <button className={styles.cancelButton} onClick={()=> closeModal()}>Cancel</button>
                    <button className={styles.saveButton}>Save Changes</button>
                  </div>
                )}
                {modalOpen.type === 'editUser' && (
                 <div  className={styles.buttonContainer}>
                    <button className={styles.cancelButton} onClick={()=> closeModal()}>Cancel</button>
                    <button className={styles.saveButton}>Save Changes</button>
                  </div>
                )}
                {modalOpen.type === 'deleteUser' && (
                  <div  className={styles.buttonContainer}>
                    <button className={styles.cancelButton} onClick={()=> closeModal()}>Cancel</button>
                    <button className={styles.saveButton}>Save Changes</button>
                  </div>
                )}
                {modalOpen.type === 'resetPassword' && (
                  <div  className={styles.buttonContainer}>
                    <button className={styles.cancelButton} onClick={()=> closeModal()}>Cancel</button>
                    <button className={styles.saveButton}>Update Password</button>
                  </div>
                )}
              </div>
          </div>
        </div>
        )
      }
    </>
  )
}

export default DeviceManagement;