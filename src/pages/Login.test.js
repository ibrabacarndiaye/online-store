import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";
import { signInWithEmailAndPassword } from "firebase/auth";

jest.mock("../firebaseConfig", () => ({ auth: {} }));
jest.mock("firebase/auth", () => ({ signInWithEmailAndPassword: jest.fn() }));

const remplirFormulaire = (email, password) => {
  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: email },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: password },
  });
  fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
};

const afficherLogin = () =>
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );

describe("Login", () => {
  afterEach(() => jest.clearAllMocks());

  it("affiche le formulaire de connexion", () => {
    afficherLogin();
    expect(
      screen.getByRole("heading", { name: /welcome back/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it("appelle Firebase avec les identifiants saisis", async () => {
    signInWithEmailAndPassword.mockResolvedValueOnce({});
    afficherLogin();

    remplirFormulaire("test@example.com", "secret123");

    await waitFor(() =>
      expect(signInWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        "test@example.com",
        "secret123"
      )
    );
  });

  it("affiche un message d'erreur si les identifiants sont invalides", async () => {
    signInWithEmailAndPassword.mockRejectedValueOnce({
      code: "auth/invalid-credential",
    });
    afficherLogin();

    remplirFormulaire("test@example.com", "mauvais");

    expect(await screen.findByRole("alert")).toHaveTextContent(/incorrect/i);
  });
});
