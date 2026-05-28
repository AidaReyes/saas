import React, { useState } from 'react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    phone: '',
    fullName: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validación de que ningún campo esté vacío
    if (!formData.companyName || !formData.phone || !formData.fullName || !formData.email || !formData.password) {
      setError('Por favor, completa todos los campos requeridos.');
      return;
    }

    console.log('Registrando cuenta y empresa:', formData);
    setSuccess(true);
    // Aquí conectarás tu lógica para insertar en la base de datos (Empresa primero, luego Usuario con el company_id obtenido)
  };

  if (success) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>¡Registro Exitoso!</h2>
          <p style={styles.subtitle}>Tu cuenta de negocio ha sido creada de manera correcta.</p>
          <button onClick={() => window.location.href = '/login'} style={styles.button}>
            Ir al Inicio de Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Crear tu Cuenta</h2>
        <p style={styles.subtitle}>Registra tu pequeña empresa e inicia a digitalizarte</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* SECCIÓN DE LA EMPRESA */}
          <h3 style={styles.sectionDivider}>Datos del Negocio</h3>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre de la Empresa</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Ej. Tienda La Principal"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Teléfono de Contacto</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="771XXXXXXX"
              style={styles.input}
            />
          </div>

          {/* SECCIÓN DEL USUARIO ADMINISTRADOR */}
          <h3 style={styles.sectionDivider}>Datos del Administrador</h3>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre Completo</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Tu nombre y apellidos"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="administrador@correo.com"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Crea una contraseña segura"
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>
            Registrar Empresa y Cuenta
          </button>
        </form>

        <p style={styles.footerText}>
          ¿Ya tienes cuenta? <a href="/login" style={styles.link}>Inicia sesión</a>
        </p>
      </div>
    </div>
  );
}

// Estilos extendidos compartidos para mantener coherencia de diseño estético y limpio
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    fontFamily: 'system-ui, sans-serif',
    padding: '20px 0'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '440px',
    boxSizing: 'border-box'
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '24px',
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center'
  },
  subtitle: {
    margin: '0 0 20px 0',
    fontSize: '14px',
    color: '#6b7280',
    textAlign: 'center'
  },
  sectionDivider: {
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#9ca3af',
    margin: '10px 0 6px 0',
    borderBottom: '1px solid #f3f4f6',
    paddingBottom: '4px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#374151'
  },
  input: {
    padding: '10px 12px',
    fontSize: '14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    outline: 'none',
    backgroundColor: '#fff'
  },
  button: {
    backgroundColor: '#006644', 
    color: '#ffffff',
    padding: '12px',
    fontSize: '14px',
    fontWeight: '600',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    marginTop: '10px'
  },
  error: {
    backgroundColor: '#fef2f2',
    color: '#991b1b',
    padding: '10px',
    borderRadius: '6px',
    fontSize: '13px',
    marginBottom: '14px',
    textAlign: 'center',
    border: '1px solid #fca5a5'
  },
  footerText: {
    marginTop: '20px',
    fontSize: '14px',
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: '0'
  },
  link: {
    color: '#006644',
    textDecoration: 'none',
    fontWeight: '500'
  }
};