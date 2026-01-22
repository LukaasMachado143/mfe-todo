type Props = {
  onLogin: (user: string) => void;
};

export default function Login({ onLogin }: Props) {
  return (
    <div>
      <h2>Login</h2>
      <button onClick={() => onLogin("lucas")}>Entrar</button>
    </div>
  );
}
