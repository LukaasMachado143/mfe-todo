import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "../pages/login";

test("chama onLogin ao clicar", async () => {
  const fn = jest.fn();
  render(<Login onLogin={fn} />);
  await userEvent.type(screen.getByPlaceholderText(/usuário/i), "lucas");
  await userEvent.type(screen.getByPlaceholderText(/senha/i), "senha123");
  await userEvent.click(screen.getByRole("button", { name: /entrar/i }));
  expect(fn).toHaveBeenCalledWith("lucas", "senha123");
});
