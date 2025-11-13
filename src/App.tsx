import { RouterProvider } from 'react-router-dom'
import { router } from './router'

export const App = () => (
  <main>
    <RouterProvider router={router} />
  </main>
)
