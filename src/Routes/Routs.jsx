import React, { Component } from 'react'
import {createBrowserRouter,RouterProvider,} from "react-router";
import Home from '../Components/Home';
import Doctor from '../Components/Doctor';
import MyBookings from '../Components/MyBookings';
import Blogs from '../Components/Blogs';
import ContactsUs from '../Components/ContactsUs';



export  const Routs=createBrowserRouter([

    {
        path:'/',
        Component:Home,
        children: [
            {
                path:'/',
                Component:Doctor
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
        ]
    }
])