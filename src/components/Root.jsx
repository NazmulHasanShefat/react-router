import React from 'react';
import Nav from './header/Nav';
import { Outlet, useNavigation } from 'react-router';
import Footer from './footer/Footer';

const Root = () => {
    const navigation = useNavigation();
    // show loder when load a page or change route
    const isNavigation = Boolean(navigation.location)
    return (
        <div>
           <Nav />
           { isNavigation && <h1>loding...</h1>}
           <Outlet />
           <Footer />
        </div>
    );
};

export default Root;