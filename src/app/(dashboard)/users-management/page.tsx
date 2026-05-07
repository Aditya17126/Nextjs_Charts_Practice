"use client"
import React, { useEffect, useState } from 'react'
import styles from "./usermanagement.module.css"
import { ChevronLeft, ChevronRight, Dot, ListFilter, Pencil, Plus, Search, Trash2, X } from 'lucide-react'

interface User {
  id: number;
  name: string;
  contactDetails: string;
  role: string;
  status: string;
  phone: string;
  createdAt: string;
}

const UserManagement = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isEditOpen , setIsEditOpen] = useState(false);
  const [isDeleteOpen , setIsDeleteOpen] = useState(false);
  const [addUserModal , setAddUserModal] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters , setFilters] = useState({
    role : "All",
    status : "All"
  })
  const usersPerPage = 4;
  const tableHeaders = [
    { header: 'NAME', key: "name" },
    { header: 'CONTACT DETAILS', key: "contactDetails" },
    { header: 'ROLE', key: "role" },
    // { header: 'STATUS', key: "status" },
    { header: 'ACTIONS', key: "actions" },
  ]

  const generateRandomUSers = (count = 10) => {
    const names = ["John Doe", "Jane Smith", "Bob Johnson", "Alice Williams", "Charlie Brown", "Diana Prince", "Ethan Hunt", "Fiona Gallagher", "George Costanza", "Hannah Montana", "Aditya", "Rahul", "Amit", "Neha", "Priya", "Rohit"];
    const addedBy = ["John Doe", "Jane Smith", "Bob Johnson", "Alice Williams", "Charlie Brown", "Diana Prince", "Ethan Hunt", "Fiona Gallagher", "George Costanza", "Hannah Montana"];
    const permissions = ["Super Admin", "Operator", "Viewer", "Editor"];
    const status = ["active", "pending", "suspended"];

    return Array.from({ length: count }, (_, idx) => ({
      id: idx + 1,
      name: names[Math.floor(Math.random() * names.length)],
      contactDetails: `user${idx + 1}@gmail.com`,
      role: permissions[Math.floor(Math.random() * permissions.length)],
      status: status[Math.floor(Math.random() * status.length)],
      phone: `+91 ${Math.floor(Math.random() * 1000000000)}`,
      createdAt: `2022-01-01`,
      actions: ""
    }))
  }

  useEffect(() => {
    const fakeData = generateRandomUSers(100);
    setUsers(fakeData);
  }, [])
   
  const filteredUsers = users.filter((user)=>{
     const roleMatch = filters.role === "All" || user.role === filters.role;
     const statusMatch = filters.status ==="All" || user.status.toLowerCase() === filters.status.toLowerCase();
     return roleMatch && statusMatch;
  })

  //PAGINATION
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  console.log("Total pages", totalPages);

  const getVisiblePages = () => {
    const pages = [];
    //Edge handles 1,2,3,4
    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }
    //Case 1: Beginning
    if (currentPage <= 2) {
      pages.push(1, 2, 3);
      if (totalPages > 3) {
        pages.push("...");
        pages.push(totalPages);
      }
    }

    //Case 2: End
    else if (currentPage >= totalPages - 1) {
      pages.push(1);
      pages.push("...");
      pages.push(totalPages - 2, totalPages - 1, totalPages);
    }
    //Case 3: Middle
    else {
      pages.push(1);
      pages.push("...");
      pages.push(currentPage - 1, currentPage, currentPage + 1);
      pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };
   

  return (
    <>
      <div className={styles.mainContainer}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>User Management</h1>
        </div>

        <div className={styles.bgCard}>
          <div className={styles.usersTableHeaders}>
            <div className={styles.usersTableHeaderLeft}>
              <div className={styles.searchContainer}>
                <Search />
                <input type="text" placeholder='Filter by name, email or phone...' id='search' />
              </div>
              <div className={styles.searchButtonContainer}>
                <button className={styles.searchButton}>Search</button>
              </div>
            </div>
            <div className={styles.usersTableHeaderRight}>
              <button className={styles.addButton} onClick={() => setAddUserModal(!addUserModal)}>
                <Plus />
                Add User
              </button>
            </div>
          </div>
          <div className={styles.usersTableContainer}>
            <table className={styles.usersTable}>
              <thead>
                <tr>
                  {
                    tableHeaders.map((header) => (
                      <th key={header.key}>{header.header}</th>
                    ))
                  }
                </tr>
              </thead>
              <tbody className={styles.usersTableBody}>
                {/* Users Body */}
                {
                  currentUsers.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div className={styles.nameCell}>
                          <span className={styles.userName}>{user.name}</span>
                          <span className={styles.userSubText}>JOINED {user.createdAt}</span>
                        </div>
                      </td>
                      <td>
                        <div className={styles.contactCell}>
                          <span className={styles.userEmail}>{user.contactDetails}</span>
                          <span className={styles.userSubText}>{user.phone}</span>
                        </div>
                      </td>
                      <td>
                        <span className={styles.roleBadge}>{user.role}</span>
                      </td>
                      {/* <td>
                        <div className={`${styles.statusBadgeContainer} ${styles[user.status.toLowerCase()]}`}>
                          <span className={`${styles.dot} ${styles[user.status.toLowerCase()]}`}></span>
                          <span className={`${styles.statusBadge} ${styles[user.status.toLowerCase()]}`}>{user.status.toUpperCase()}</span>
                        </div>
                      </td> */}
                      <td>
                        <div className={styles.actionButtons}>
                          <button className={styles.editButton} onClick={() => {setSelectedUser(user); setIsEditOpen(true)}}><Pencil /></button>
                          <button className={styles.deleteButton} onClick={() => {setSelectedUser(user); setIsDeleteOpen(true)}}><Trash2 /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
          <div className={styles.usersTableFooter}>
            <div className={styles.usersTableFooterLeft}>
              <p>
                Showing {indexOfFirstUser + 1}  to{" "}
                {Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} users
              </p>
            </div>
            <div className={styles.usersTableFooterRight}>
              <button className={styles.usersTableFooterButton} onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}><ChevronLeft /></button>
              {
                getVisiblePages().map((page, idx) => {
                  if (page === "...") {
                    return <span key={idx} className={styles.dots}>...</span>
                  }
                  return (
                    <button className={styles.paginatedButton} key={idx} onClick={() => setCurrentPage(page as number)}
                      style={{ backgroundColor: currentPage === page ? "#0f639c" : "#ffffff", color: currentPage === page ? "#ffffff" : "#415976" }}
                    >{page}</button>
                  )
                })
              }
              <button className={styles.usersTableFooterButton} onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === Math.ceil(users.length / usersPerPage)}><ChevronRight /></button>
            </div>
          </div>
        </div>
      </div>
      {
        isFilterOpen && (
          <FilterModal filters={filters} setFilters={setFilters} onClose={() => setIsFilterOpen(false)} />
        )
      }
      {
        isEditOpen && selectedUser && (
          <EditModal onClose={() => setIsEditOpen(false)}  user={selectedUser} setUsers={setUsers}/>
        )
      }
      {
        isDeleteOpen && selectedUser && (
          <DeleteModal onClose={() => setIsDeleteOpen(false)} user={selectedUser} setUsers={setUsers}/>
        )
      }
      {
         addUserModal && (
          <AddUserModal onClose={() => setAddUserModal(!addUserModal)} setUsers={setUsers}/>
         )
      }
    </>
  )
}

export default UserManagement;

const FilterModal = ({ filters, setFilters, onClose }) => {
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h3>Filters</h3>
          <button onClick={onClose}><X /></button>
        </div>

        <div className={styles.filterSection}>
          <label>Role</label>
          <select value={filters.role} onChange={(e) => setFilters({...filters , role: e.target.value})}>
            <option>All</option>
            <option>Super Admin</option>
            <option>Operator</option>
            <option>Viewer</option>
          </select>
        </div>

        <div className={styles.filterSection}>
          <label>Status</label>
          <select value={filters.status} onChange={(e) => setFilters({...filters , status: e.target.value})}>
            <option>All</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>
        </div>

        <div className={styles.modalActions}>
          <button onClick={onClose}>Apply</button>
        </div>

      </div>
    </div>
  )
} 

const EditModal = ({onClose, user, setUsers}: {onClose: () => void, user: User, setUsers: (users: User[]) => void}) =>{
  const [formData, setFormData] = useState(user);
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h3>Edit User</h3>
          <button onClick={onClose}><X /></button>
        </div>

        <div className={styles.filterSection}>
          <label>Name</label>
          <input type="text" placeholder='Name' value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}/>
        </div>

        <div className={styles.filterSection}>
          <label>Email</label>
          <input type="text" placeholder='Email' value={formData.contactDetails} onChange={(e) => setFormData({...formData, contactDetails: e.target.value})}/>
        </div>

        <div className={styles.filterSection}>
          <label>Phone</label>
          <input type="text" placeholder='Phone' value={formData.phone} onChange={(e) => setFormData({...formData , phone:e.target.value})}/>
        </div>

        <div className={styles.filterSection}>
          <label>Role</label>
          <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
            <option>Super Admin</option>
            <option>Operator</option>
            <option>Viewer</option>
          </select>
        </div>

        <div className={styles.filterSection}>
          <label>Status</label>
          <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>
        </div>

        <div className={styles.modalActions}>
          <button onClick={()=> { setUsers(prev => prev.map(u => u.id === user.id ? formData : u)); onClose();}}>Apply</button>
        </div>

      </div>
    </div>
  )
}

const DeleteModal = ({onClose, user, setUsers}: {onClose: () => void, user: User, setUsers: (users: User[]) => void}) =>{
  const [formData , setFormData] = useState(user);
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h3>Delete User</h3>
          <button onClick={onClose}><X /></button>
        </div>

        <div className={styles.filterSection}>
          <p>Are you sure you want to delete this user?</p>
        </div>

        <div className={styles.modalActions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={() => {setUsers(prev => prev.filter(u => u.id !== user.id)); onClose();}}>Delete</button>
        </div>

      </div>
    </div>
  )
}

const AddUserModal = ({onClose , setUsers}: {onClose: () => void}) =>{
 const [formData , setFormData] = useState({
   name : "",
   email: "",
   phone :"",
   role : "Viewer",
   status : "Active"
 })
 const handleApply = () =>{
   console.log("formData",formData);
   if(!formData.name || !formData.email || !formData.phone || !formData.role || !formData.status){
    alert("Please fill all the fields");
    return;
   }
   const newUser = {
    ...formData,
    id: Date.now(),
   }
   setUsers(prev => [...prev, newUser]); 
   onClose(); 
 }
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h3>Add User</h3>
          <button onClick={onClose}><X /></button>
        </div>

        <div className={styles.filterSection}>
          <label>Name</label>
          <input type="text" placeholder='Name' value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}/>
        </div>

        <div className={styles.filterSection}>
          <label>Email</label>
          <input type="text" placeholder='Email' value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}/>
        </div>

        <div className={styles.filterSection}>
          <label>Phone</label>
          <input type="text" placeholder='Phone' value={formData.phone} onChange={(e) => setFormData({...formData , phone:e.target.value})}/>
        </div>

        <div className={styles.filterSection}>
          <label>Role</label>
          <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
            <option>Super Admin</option>
            <option>Operator</option>
            <option>Viewer</option>
          </select>
        </div>

        <div className={styles.filterSection}>
          <label>Status</label>
          <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>
        </div>

        <div className={styles.modalActions}>
          <button onClick={()=> handleApply()}>Apply</button>
        </div>

      </div>
    </div>
  )
}