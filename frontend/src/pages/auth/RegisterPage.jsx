import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import { useAuth } from "../../context/AuthContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function evaluatePasswordPace(pw) {
  if (!pw) return { score: 0, label: "Wajib minimal 8 karakter" };
  if (pw.length < 8) {
    return {
      score: 1,
      label: `Belum cukup: kurang ${8 - pw.length} karakter lagi`,
    };
  }

  let score = 2;
  if (pw.length >= 11 && /[A-Za-z]/.test(pw)) score += 1;
  if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;

  const clamped = Math.min(4, score);
  const labels = {
    2: "Memenuhi syarat (8+ karakter)",
    3: "Kuat (kombinasi karakter baik)",
    4: "Sangat kuat (siap digunakan)",
  };

  return { score: clamped, label: labels[clamped] };
}

function translateApiFieldError(msg) {
  if (!msg) return "";
  if (msg.includes("already been taken")) {
    return "Email ini sudah terdaftar. Gunakan halaman Masuk atau email lain.";
  }
  if (msg.includes("confirmation does not match")) {
    return "Konfirmasi kata sandi tidak sama dengan kata sandi utama.";
  }
  if (msg.includes("at least 8 characters")) {
    return "Kata sandi wajib minimal 8 karakter.";
  }
  return msg;
}

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [generalError, setGeneralError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const { register } = useAuth();
  const navigate = useNavigate();

  const pace = useMemo(() => evaluatePasswordPace(password), [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError("");
    setFieldErrors({});

    const cleanedName = name.trim();
    const cleanedEmail = email.trim();
    const localErrors = {};

    if (!cleanedName) {
      localErrors.name =
        "Nama lengkap belum diisi. Masukkan nama sesuai identitas peserta.";
    }
    if (!cleanedEmail) {
      localErrors.email =
        "Alamat email belum diisi. Masukkan email aktif untuk bukti registrasi.";
    } else if (!EMAIL_PATTERN.test(cleanedEmail)) {
      localErrors.email =
        "Format email belum valid. Gunakan format seperti nama@contoh.com.";
    }
    if (!password) {
      localErrors.password =
        "Kata sandi belum diisi. Buat kata sandi minimal 8 karakter.";
    } else if (password.length < 8) {
      localErrors.password =
        "Kata sandi terlalu pendek. Masukkan minimal 8 karakter.";
    }
    if (!passwordConfirmation) {
      localErrors.password_confirmation =
        "Konfirmasi kata sandi belum diisi. Ketik ulang kata sandi Anda.";
    } else if (password && password !== passwordConfirmation) {
      localErrors.password_confirmation =
        "Konfirmasi kata sandi belum cocok. Pastikan kedua kolom sandi sama.";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      if (localErrors.name) nameRef.current?.focus();
      else if (localErrors.email) emailRef.current?.focus();
      else if (localErrors.password) passwordRef.current?.focus();
      else if (localErrors.password_confirmation) confirmRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: cleanedName,
        email: cleanedEmail,
        password,
        password_confirmation: passwordConfirmation,
      });
      navigate("/");
    } catch (err) {
      if (!err.response) {
        setGeneralError(
          "Tidak dapat terhubung ke server API di localhost:8000. Pastikan backend Laravel sedang berjalan lalu coba kembali.",
        );
      } else if (err.response?.status === 422 && err.response?.data?.errors) {
        const apiErrors = err.response.data.errors;
        setFieldErrors({
          name: translateApiFieldError(apiErrors.name?.[0]),
          email: translateApiFieldError(apiErrors.email?.[0]),
          password: translateApiFieldError(apiErrors.password?.[0]),
        });
      } else {
        setGeneralError(
          err.response?.data?.message ||
            "Pendaftaran belum berhasil diproses. Periksa kembali isian Anda.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const passwordsMatch =
    Boolean(passwordConfirmation) &&
    password.length >= 8 &&
    password === passwordConfirmation;

  return (
    <AuthLayout
      mode="register"
      previewName={name}
      previewEmail={email}
      title="Daftar Akun Pelari"
      subtitle="Isi data diri Anda untuk membuat profil member WebLari dan mulai mendaftar ke berbagai event lari."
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
            <label className="wl-label" htmlFor="reg-name">
              Nama Lengkap Peserta
            </label>
          </div>
          <div className="wl-input-wrap">
            <input
              ref={nameRef}
              id="reg-name"
              className="wl-input"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Nama lengkap sesuai identitas"
              value={name}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "reg-name-error" : undefined}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
              required
            />
          </div>
          {fieldErrors.name && (
            <p id="reg-name-error" className="wl-field-error" role="alert">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="wl-field">
          <div className="wl-label-row">
            <label className="wl-label" htmlFor="reg-email">
              Alamat Email Aktif
            </label>
          </div>
          <div className="wl-input-wrap">
            <input
              ref={emailRef}
              id="reg-email"
              className="wl-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="nama@contoh.com"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "reg-email-error" : undefined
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
            <p id="reg-email-error" className="wl-field-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="wl-field">
          <div className="wl-label-row">
            <label className="wl-label" htmlFor="reg-password">
              Kata Sandi
            </label>
          </div>
          <div className="wl-input-wrap">
            <input
              ref={passwordRef}
              id="reg-password"
              className="wl-input has-toggle"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="new-password"
              placeholder="Minimal 8 karakter"
              value={password}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password
                  ? "reg-password-pace reg-password-error"
                  : "reg-password-pace"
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

          <div
            id="reg-password-pace"
            className="wl-pace-meter"
            aria-live="polite"
          >
            <div className="wl-pace-bars" aria-hidden="true">
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  className={`wl-pace-bar ${
                    password && step <= pace.score
                      ? `is-filled level-${pace.score}`
                      : ""
                  }`}
                />
              ))}
            </div>
            <div className="wl-pace-caption">
              <span>STATUS SANDI</span>
              <span>{pace.label}</span>
            </div>
          </div>

          {fieldErrors.password && (
            <p id="reg-password-error" className="wl-field-error" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="wl-field">
          <div className="wl-label-row">
            <label className="wl-label" htmlFor="reg-password-confirm">
              Konfirmasi Kata Sandi
            </label>
            {passwordsMatch && (
              <span className="wl-label-hint">Konfirmasi sandi cocok</span>
            )}
          </div>
          <div className="wl-input-wrap">
            <input
              ref={confirmRef}
              id="reg-password-confirm"
              className="wl-input"
              type={showPassword ? "text" : "password"}
              name="password_confirmation"
              autoComplete="new-password"
              placeholder="Ketik ulang kata sandi"
              value={passwordConfirmation}
              aria-invalid={Boolean(fieldErrors.password_confirmation)}
              aria-describedby={
                fieldErrors.password_confirmation
                  ? "reg-confirm-error"
                  : undefined
              }
              onChange={(e) => {
                setPasswordConfirmation(e.target.value);
                if (fieldErrors.password_confirmation) {
                  setFieldErrors((prev) => ({
                    ...prev,
                    password_confirmation: "",
                  }));
                }
              }}
              required
            />
          </div>
          {fieldErrors.password_confirmation && (
            <p id="reg-confirm-error" className="wl-field-error" role="alert">
              {fieldErrors.password_confirmation}
            </p>
          )}
        </div>

        <button type="submit" className="wl-submit-btn" disabled={submitting}>
          <span className="wl-submit-text">
            {submitting ? "Mendaftarkan Akun..." : "Buat Akun Pelari"}
          </span>
          <span className="wl-submit-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </form>

      <div className="wl-alt-prompt">
        <span>Sudah terdaftar sebagai member WebLari?</span>
        <Link to="/login" className="wl-alt-link">
          Masuk ke akun
        </Link>
      </div>
    </AuthLayout>
  );
}

export default RegisterPage;
