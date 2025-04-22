import React, { Component } from 'react'
import {createBrowserRouter} from "react-router";
import Home from '../Components/Home';
import Doctor from '../Components/Doctor';
import MyBookings from '../Components/MyBookings';
import Blogs from '../Components/Blogs';
import ContactsUs from '../Components/ContactsUs';
// import Error from '../Components/Error'
import Details from '../Components/Details';
import ErrorPage from '../Components/Error';



export  const Routs=createBrowserRouter([

    {
        path:'/',
        Component:Home,
        errorElement:<ErrorPage></ErrorPage>,
        children: [
            {
                path:'/',
                Component:Doctor,
                // loader:()=> fetch('Doctor.json')
            },
            {
                path:'/mybookings',
                Component:MyBookings
            },
            {
                path:'/blogs',
                Component:Blogs
            },
            {
                path:'/contacts',
                Component:ContactsUs
            },
            {
                path:'/details/:id',
                Component:Details,
                loader:()=> fetch('../Doctor.json')
            }
        ]
    }
])