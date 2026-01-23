import React, { useState, Suspense } from "react";

const RemoteLogin = React.lazy(() => import("remote/Login"));

export default function App() {
  const [user, setUser] = useState<string | null>(null);

  if (!user) {
    return (
      <Suspense fallback={<p>Carregnado login remoto...</p>}>
        <RemoteLogin onLogin={setUser} />
      </Suspense>
    );
  }

  return <h1>Bem-vindo, {user}!</h1>;
}
