import SearchPage from "./pages/SearchPage"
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
        loader: async ({ request }) => {
          console.log(request)
          const { searchParams } = new URL(request.url)
          const term = searchParams.get('term')

          if (!term) {
            throw new Error('Search term must be provided')
          }

          const res = await fetch(`https://registry.npmjs.org/-/v1/search?text=${term}`)

          const data = await res.json()

          return data.objects
        },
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
