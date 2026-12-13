import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Switch, Route } from "react-router-dom";
import ProductCard from "./ProductCard";

const product = {
  id: 7,
  title: "Produit test",
  description: "Description du produit",
  price: 12.5,
  image: "produit.png",
};

describe("ProductCard", () => {
  it("affiche les informations du produit", () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>
    );

    expect(screen.getByText("Produit test")).toBeInTheDocument();
    expect(screen.getByText("Description du produit")).toBeInTheDocument();
    expect(screen.getByText("12.5 $")).toBeInTheDocument();
  });

  it("navigue vers la page détail au clic", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Switch>
          <Route exact path="/" render={() => <ProductCard product={product} />} />
          <Route
            path="/products/7"
            render={() => <div>Détail du produit</div>}
          />
        </Switch>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /voir le produit/i }));

    expect(screen.getByText("Détail du produit")).toBeInTheDocument();
  });
});
