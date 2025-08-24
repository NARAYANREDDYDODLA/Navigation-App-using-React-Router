import SearchPage from "./pages/search/SearchPage"
import { searchLoader } from "./pages/search/searchLoader"
import HomePage from "./pages/home/HomePage"
import { homeLoader } from "./pages/home/homeLoader"
import DetailsPage from "./pages/Details/DetailsPage"
import { detailsLoader } from "./pages/Details/detailsLoader"
import Root from "./pages/Root"
import { createBrowserRouter, RouterProvider } from "react-router-dom"


const router = createBrowserRouter([

  {

    path: '/',
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: homeLoader,
      },
      {
        path: "/search",
        element: <SearchPage />,
        loader: searchLoader,
      },
      {
        path: "/packages/:name",
        element: <DetailsPage />,
        loader: detailsLoader,
      }

    ]


  }

]
)
function App() {


  return <RouterProvider router={router} />

}

export default App
