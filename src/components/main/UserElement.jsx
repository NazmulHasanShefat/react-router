import React, { use } from 'react';

const UserElement = ({ playerPromise }) => {
    const players = use(playerPromise)
    console.log(players.players)
    return (
        <div>
            <h1>this is player page</h1>
        </div>
    );
};

export default UserElement;