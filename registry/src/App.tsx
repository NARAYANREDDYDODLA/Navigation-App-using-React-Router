import SearchPage from "./pages/search/SearchPage"
import { searchLoader } from "./pages/search/searchLoader"
import HomePage from "./pages/HomePage"
import DetailsPage from "./pages/DetailsPage"
import Root from "./pages/Root"
import { createBrowserRouter, RouterProvider } from "react-router-dom"


const router = createBrowserRouter([

  {

    path: '/',
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "/search",
        element: <SearchPage />,
        loader: searchLoader,
      },
      {
        path: "/packages/:name",
        element: <DetailsPage />
      }

    ]


  }

]
)
function App() {


  return <RouterProvider router={router} />

}

export default App
