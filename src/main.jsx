import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Root.jsx'
import Pricing from './pages/Pricing.jsx'
import Dashbord from './pages/dashbord.jsx'
import Home from './pages/Home.jsx'
import About from './pages/about.jsx'
import GetUsers from './pages/GetUsers.jsx'
import UserElement from './components/main/UserElement.jsx'
import GetSingleUser from './pages/GetSingleUser.jsx'
import NotFound from './pages/NotFound.jsx'
const playerPromise = fetch("https://players-api-navy.vercel.app/api/all-players")
.then((res)=> res.json())
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home},
      { path: "about", Component: About},
      { path: "pricing", Component: Pricing},
      { path: "dashbord", Component: Dashbord},
      {
        path: "getusers",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: GetUsers 
      },
      {
        path: "getplayers",
        element: <Suspense fallback={<h1>loding...</h1>}>
          <UserElement playerPromise={playerPromise}/>
        </Suspense>
      },
      {
        // dynamic korar jonno : dite hobe
        path: "getsingleuser/:userId",
        // user id হিসাবে যেই id params এ এসেসে সেটাকে ei params er মধ্যে পাওয়া যাবে
        loader: ({ params }) => {
          console.log(params.userId)
         return fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`)
        },
        element: <GetSingleUser />
      }
    ]
  },
  {
    path: "*",
    Component: NotFound
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
