import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage, getErrorStatus } from "../api/client";
import { useAuth } from "../context/AuthContext";

interface LoginErrors {
  email?: string;
  password?: string;
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const inFlight = useRef(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submitting || inFlight.current) {
      return;
    }

    const found: LoginErrors = {};

    if (!email.includes("@")) {
      found.email = "Geçerli bir e-posta girin.";
    }

    if (password.length < 6) {
      found.password = "Şifre en az 6 karakter olmalı.";
    }

    setErrors(found);

    if (Object.keys(found).length > 0) {
      return;
    }

    inFlight.current = true;
    setSubmitting(true);
    setServerError("");

    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setServerError(getErrorStatus(err) === 401 ? "E-posta ya da şifre hatalı." : getErrorMessage(err));
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Giriş Yap</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {serverError && (
          <p className="mesaj mesaj--hata" role="alert">
            {serverError}
          </p>
        )}
        <p>
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
          />
          <span className="hata-metni">{errors.email}</span>
        </p>
        <p>
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined}
          />
          <span className="hata-metni">{errors.password}</span>
        </p>
        <p>
          <button type="submit" disabled={submitting}>
            {submitting ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
        </p>
        <p className="baglantilar">
          <Link to="/forgot-password">Şifremi unuttum</Link>
          <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
        </p>
      </form>
    </>
  );
}

export default LoginPage;
