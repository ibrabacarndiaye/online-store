import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Switch, Route } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import { onAuthStateChanged } from "firebase/auth";

jest.mock("../firebaseConfig", () => ({ auth: {} }));
jest.mock("firebase/auth", () => ({ onAuthStateChanged: jest.fn() }));

const ContenuPrive = () => <div>Contenu privé</div>;

const afficherRouteProtegee = () =>
  render(
    <MemoryRouter initialEntries={["/prive"]}>
      <Switch>
        <PrivateRoute path="/prive" component={ContenuPrive} />
        <Route path="/" render={() => <div>Page de connexion</div>} />
      </Switch>
    </MemoryRouter>
  );

describe("PrivateRoute", () => {
  afterEach(() => jest.clearAllMocks());

  it("redirige vers la connexion sans utilisateur", async () => {
    onAuthStateChanged.mockImplementation((_auth, callback) => {
      callback(null);
      return () => {};
    });

    afficherRouteProtegee();

    expect(await screen.findByText("Page de connexion")).toBeInTheDocument();
    expect(screen.queryByText("Contenu privé")).not.toBeInTheDocument();
  });

  it("affiche le contenu avec un utilisateur connecté", async () => {
    onAuthStateChanged.mockImplementation((_auth, callback) => {
      callback({ email: "test@example.com" });
      return () => {};
    });

    afficherRouteProtegee();

    expect(await screen.findByText("Contenu privé")).toBeInTheDocument();
  });
});
