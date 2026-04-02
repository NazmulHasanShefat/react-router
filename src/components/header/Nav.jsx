import React from 'react';
import { Link, NavLink } from 'react-router';

const Nav = () => {
    return (
        <div style={{ display: "flex", gap: "20px"}}>
           <NavLink to={"/"} className={({ isActive, isPending})=> isActive ? "active": isPending ? "pendingClass" : ""}>home</NavLink>
           <NavLink to={"/dashbord"} className={({ isActive, isPending})=> isActive ? "active": isPending ? "pendingClass" : ""}>Dashbord</NavLink>
           <NavLink to={"/about"} className={({ isActive, isPending})=> isActive ? "active": isPending ? "pendingClass" : ""}>about</NavLink>
           <NavLink to={"/pricing"} className={({ isActive, isPending})=> isActive ? "active": isPending ? "pendingClass" : ""}>pricing</NavLink>
           <NavLink to={"/getusers"} className={({ isActive, isPending})=> isActive ? "active": isPending ? "pendingClass" : ""}>getusers</NavLink>
           <NavLink to={"/getplayers"} className={({ isActive, isPending})=> isActive ? "active": isPending ? "pendingClass" : ""}>getplayers</NavLink>
            {/* <Link to={"/"}>Home</Link>
            <Link to={"/dashbord"}>dashbord</Link>
            <Link to={"/about"}>about</Link>
            <Link to={"/pricing"}>pricing</Link> */}
        </div>
    );
};

export default Nav;