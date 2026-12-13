import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import AllProducts from "./AllProducts";

jest.mock("axios");
jest.mock("../firebaseConfig", () => ({ auth: {} }));
jest.mock("firebase/auth", () => ({ signOut: jest.fn() }));
jest.mock("../api", () => ({
  get: jest.fn(() => Promise.resolve({ data: [] })),
  post: jest.fn(),
  patch: jest.fn(),
  delete: jest.fn(),
}));

const products = [
  { id: 1, title: "T-Shirt", description: "Un t-shirt", price: 10, image: "a.png" },
  { id: 2, title: "Casque audio", description: "Un casque", price: 20, image: "b.png" },
];

const afficherAllProducts = () =>
  render(
    <MemoryRouter>
      <AllProducts />
    </MemoryRouter>
  );

describe("AllProducts", () => {
  beforeEach(() => {
    axios.get.mockResolvedValue({ data: products });
  });

  afterEach(() => jest.clearAllMocks());

  it("charge et affiche les produits", async () => {
    afficherAllProducts();

    expect(await screen.findByText("T-Shirt")).toBeInTheDocument();
    expect(screen.getByText("Casque audio")).toBeInTheDocument();
  });

  it("filtre les produits avec la recherche", async () => {
    afficherAllProducts();
    await screen.findByText("T-Shirt");

    fireEvent.change(screen.getByPlaceholderText(/rechercher un produit/i), {
      target: { value: "casque" },
    });

    expect(screen.queryByText("T-Shirt")).not.toBeInTheDocument();
    expect(screen.getByText("Casque audio")).toBeInTheDocument();
  });
});
