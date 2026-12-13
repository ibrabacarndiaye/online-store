import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import Login from "./pages/Login";
import AllProducts from "./pages/AllProducts";
import Register from "./pages/Register";
import Categories from "./pages/Categories";
import Sort from "./pages/Sort";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import PrivateRoute from "./components/PrivateRoute";

const App = () => {
    return (
      <BrowserRouter>
        <Switch>
          <Route path="/" exact component={Login} />
          <Route path="/login" exact component={Login} />
          <Route path="/register" exact component={Register} />

          <PrivateRoute path="/allProducts" exact component={AllProducts} />
          <PrivateRoute path="/categories" exact component={Categories} />
          <PrivateRoute path="/sort" exact component={Sort} />
          <PrivateRoute path="/products/:id" exact component={ProductDetails} />
          <PrivateRoute path="/cart" exact component={Cart} />
        </Switch>
      </BrowserRouter>
    )
}

export default App;
