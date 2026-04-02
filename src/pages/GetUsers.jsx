import React from 'react';
import { useLoaderData } from 'react-router';
import UserCard from '../components/main/UserCard';

const GetUsers = () => {
    const  users  = useLoaderData();
    console.log(users)
    return (
        <div>
            {users.map((user, index)=> <UserCard user={user} key={index}/>)}
        </div>
    );
};

export default GetUsers;