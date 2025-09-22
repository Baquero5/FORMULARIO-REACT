import React, { useState } from 'react';

const expresiones = {
  nombre: /^[a-zA-ZÀ-ÿ\s]{1,40}$/, 
  correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
  password: /^.{8,}$/ // mínimo 8 caracteres
};

export default function Formulario() {
  const [values, setValues] = useState({ nombre: '', correo: '', password: '' });
  const [errors, setErrors] = useState({ nombre: '', correo: '', password: '' });
  const [touched, setTouched] = useState({ nombre: false, correo: false, password: false });
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value) => {
    if (name === 'nombre' && !expresiones.nombre.test(value)) {
      return 'El nombre solo puede contener letras y espacios (máx 40).';
    }
    if (name === 'correo' && !expresiones.correo.test(value)) {
      return 'Introduce un correo válido.';
    }
    if (name === 'password' && !expresiones.password.test(value)) {
      return 'La contraseña debe tener al menos 8 caracteres.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, values[name]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      nombre: validateField('nombre', values.nombre),
      correo: validateField('correo', values.correo),
      password: validateField('password', values.password)
    };
    setErrors(newErrors);
    setTouched({ nombre: true, correo: true, password: true });

    const isValid = !newErrors.nombre && !newErrors.correo && !newErrors.password;

    if (isValid) {
      setSubmitted(true);
      // Simulamos envío
      setTimeout(() => {
        setSubmitted(false);
        setValues({ nombre: '', correo: '', password: '' });
        setTouched({ nombre: false, correo: false, password: false });
        setErrors({ nombre: '', correo: '', password: '' });
      }, 2500);
    }
  };

  return (
    <form className="container" onSubmit={handleSubmit} noValidate>
      {submitted && <div className="alert alert-success">Formulario enviado con éxito </div>}

      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="nombre" className="form-label">Nombre</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            className={`form-control ${touched.nombre ? (errors.nombre ? 'is-invalid' : 'is-valid') : ''}`}
            value={values.nombre}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="John Doe"
          />
          {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="correo" className="form-label">Correo</label>
          <input
            type="email"
            id="correo"
            name="correo"
            className={`form-control ${touched.correo ? (errors.correo ? 'is-invalid' : 'is-valid') : ''}`}
            value={values.correo}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="correo@correo.com"
          />
          {errors.correo && <div className="invalid-feedback">{errors.correo}</div>}
        </div>

        <div className="col-12">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            className={`form-control ${touched.password ? (errors.password ? 'is-invalid' : 'is-valid') : ''}`}
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
        </div>

        <div className="col-12 d-flex justify-content-center">
          <button type="submit" className="btn btn-primary">Enviar</button>
        </div>
      </div>
    </form>
  );
}
