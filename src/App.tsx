import { RouterProvider } from "react-router-dom";
import "./App.css";
import Router from "./Router";
import MoviesContextProvider from "./contexts/contextProviders/MoviesContextProvider";
import { Provider } from "react-redux";
import { store } from "./redux/Store";

function App() {
  return (
    <div>
      <Provider store={store}>
        <MoviesContextProvider>
          <RouterProvider router={Router}></RouterProvider>
        </MoviesContextProvider>
      </Provider>
    </div>
  );
}

export default App;
