import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import { useAuth } from "../../context/AuthContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [generalError, setGeneralError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError("");
    setFieldErrors({});

    const cleanedEmail = email.trim();
    const nextErrors = {};

    if (!cleanedEmail) {
      nextErrors.email =
        "Alamat email belum diisi. Masukkan email akun pelari Anda.";
    } else if (!EMAIL_PATTERN.test(cleanedEmail)) {
      nextErrors.email =
        "Format email belum valid. Gunakan format seperti nama@contoh.com.";
    }

    if (!password) {
      nextErrors.password =
        "Kata sandi belum diisi. Masukkan kata sandi akun Anda.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.password) {
        passwordRef.current?.focus();
      }
      return;
    }

    setSubmitting(true);

    try {
      await login(cleanedEmail, password, rememberMe);
      navigate("/");
    } catch (err) {
      if (!err.response) {
        setGeneralError(
          "Tidak dapat terhubung ke server API di localhost:8000. Pastikan backend Laravel sedang berjalan lalu coba kembali.",
        );
      } else {
        const apiError =
          err.response?.data?.errors?.email?.[0] ||
          err.response?.data?.message ||
          "Email atau kata sandi tidak sesuai. Periksa kembali lalu ulangi.";
        setGeneralError(apiError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      mode="login"
      previewEmail={email}
      title="Masuk Akun Pelari"
      subtitle="Masuk dengan email terdaftar untuk mengelola pendaftaran event dan profil kepesertaan Anda."
    >
      <form
        className="wl-auth-form"
        onSubmit={handleSubmit}
        aria-busy={submitting}
        noValidate
      >
        {generalError && (
          <div className="wl-alert-error" role="alert">
            {generalError}
          </div>
        )}

        <div className="wl-field">
          <div className="wl-label-row">
            <label className="wl-label" htmlFor="login-email">
              Alamat Email
            </label>
          </div>
          <div className="wl-input-wrap">
            <input
              ref={emailRef}
              id="login-email"
              className="wl-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="nama@contoh.com"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "login-email-error" : undefined
              }
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
              required
            />
          </div>
          {fieldErrors.email && (
            <p id="login-email-error" className="wl-field-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="wl-field">
          <div className="wl-label-row">
            <label className="wl-label" htmlFor="login-password">
              Kata Sandi
            </label>
          </div>
          <div className="wl-input-wrap">
            <input
              ref={passwordRef}
              id="login-password"
              className="wl-input has-toggle"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              placeholder="Masukkan kata sandi Anda"
              value={password}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? "login-password-error" : undefined
              }
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: "" }));
                }
              }}
              required
            />
            <button
              type="button"
              className="wl-pw-toggle"
              aria-pressed={showPassword}
              aria-label={
                showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
              }
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "TUTUP" : "LIHAT"}
            </button>
          </div>
          {fieldErrors.password && (
            <p
              id="login-password-error"
              className="wl-field-error"
              role="alert"
            >
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="wl-form-row-meta">
          <label className="wl-checkbox-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Simpan sesi login di perangkat ini</span>
          </label>
        </div>

        <button type="submit" className="wl-submit-btn" disabled={submitting}>
          <span className="wl-submit-text">
            {submitting ? "Memproses Login..." : "Masuk ke Akun"}
          </span>
          <span className="wl-submit-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </form>

      <div className="wl-alt-prompt">
        <span>Belum punya akun pelari WebLari?</span>
        <Link to="/register" className="wl-alt-link">
          Daftar akun baru
        </Link>
      </div>
    </AuthLayout>
  );
}

export default LoginPage;
