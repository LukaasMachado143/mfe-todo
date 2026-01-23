import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Login";

test("chama onLogin ao clicar", async () => {
  const fn = jest.fn();
  render(<Login onLogin={fn} />);
  await userEvent.click(screen.getByRole("button", { name: /entrar/i }));
  expect(fn).toHaveBeenCalledWith("lucas");
});
