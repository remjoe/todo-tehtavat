import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './screens/App'
import Authentication, { AuthenticationMode } from './screens/Authentication'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './screens/NotFound'
import UserProvider from './context/UserProvider'
import './index.css'

const router = createBrowserRouter([
  {
    errorElement: <NotFound />,
  },
  {
    path: '/signin',
    element: <Authentication authenticationMode={AuthenticationMode.SignIn} />,
  },
  {
    path: '/signup',
    element: <Authentication authenticationMode={AuthenticationMode.SignUp} />,
  },
  {
    element: <ProtectedRoute />,  // This uses useUser()
    children: [
      {
        path: '/',
        element: <App />,
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>     
      <RouterProvider router={router} />
    </UserProvider>
  </StrictMode>
)
