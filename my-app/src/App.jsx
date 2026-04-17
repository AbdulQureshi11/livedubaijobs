import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import Navigation from "./pages/Navigation/Navigation"
import Home from "./pages/Home"
import Findjobs from "./pages/Findjobs"
import Browsecompanies from "./pages/Browsecompanies"
import Aboutus from "./pages/Aboutus"
import Contactus from "./pages/Contactus"

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Navigation />}>
        <Route path="/" element={<Home />} />
        <Route path="/find-jobs" element={<Findjobs />} />
        <Route path="/browser-companies" element={<Browsecompanies />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/contactus" element={<Contactus />} />
      </Route>
    )
  )

  return <RouterProvider router={router} />
}

export default App