import React from 'react';


const UserList = ({ users, viewUser, editUser, deleteUser }) => {
    return (
        <div>
            <h2>User List</h2>
            <table class="table">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Name</td>
                        <td>Email</td>
                        <td>Age</td>
                        <td>Action</td>
                    </tr>
                </thead>
                {users.map((u) => (
                    <tr>
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.age}</td>
                        <td>
                            <button onClick={() => viewUser(u)}>View</button>
                            <button onClick={() => editUser(u)}>Edit</button>
                            <button onClick={() => deleteUser(u.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </table>
            
        </div>
    );
};

export default UserList;

 //"react-bootstrap": "^2.10.10",