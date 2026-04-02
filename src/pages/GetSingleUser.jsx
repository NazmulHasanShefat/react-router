import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const GetSingleUser = () => {
    const user = useLoaderData();
    console.log(user)
    const navigate = useNavigate();
    const handleClik = ()=>{
        // মানে এক ধাপ পেছনে যাও 
        navigate(-1)
    }
    // get params from url
    // const params = useParams();
    // console.log(params.userId)
    // we can destucture it like
    const {userId} = useParams();
    // route e যে name দিয়েছিলেন সেই নাম দিয়েই distucture করতে হবে 
    console.log(userId)
    return (
        <div>
            <h1>this is for single user</h1>
            <p>user name: {user.name}</p>
            <p>user email: {user.email}</p>
            <button onClick={handleClik}>Go back</button>
        </div>
    );
};

export default GetSingleUser;