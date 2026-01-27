import { useState } from "react";
import styles from "./styles.module.scss";
type Props = {
  onLogin: (user: string, password: string) => void;
};

export default function Login({ onLogin }: Props) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h2>Login</h2>
        <input
          className={styles.input}
          placeholder="Usuário"
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className={styles.actions}>
          <button className={styles.button} onClick={() => onLogin(user, password)}>
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}
