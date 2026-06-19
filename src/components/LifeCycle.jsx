import { useEffect, useState } from "react";

function LifeCycle({ count }) {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        console.log("Count is:", count);
    }, [count]);

    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then((response) => response.json())
            .then((data) => {
                setUsers(data.users);
            });
    }, []);
    return (
        <div>
            <h1>User's Table</h1>
            <table border={1}>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>User Image</th>
                        <th>FirstName</th>
                        <th>LastName</th>
                        <th>User Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>
                                <img src={user.image} alt="User" width="50" />
                            </td>
                            <td>{user.firstName}</td>
                            <td>{user.lastName}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default LifeCycle;