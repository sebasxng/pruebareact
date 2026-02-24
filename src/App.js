import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const Sidebar = ({ open, onClose, onNavigate, current }) => (
  <aside className={`sidebar ${open ? 'open' : ''}`}>
    <div className="sidebar-header">
      <h3>Menú</h3>
      <button className="close-btn" onClick={onClose} aria-label="Cerrar menú">×</button>
    </div>
    <nav className="sidebar-nav">
      <button className={current === 'clientes' ? 'active' : ''} onClick={() => onNavigate('clientes')}>Clientes</button>
      <button className={current === 'coches' ? 'active' : ''} onClick={() => onNavigate('coches')}>Coches</button>
      <button className={current === 'revisiones' ? 'active' : ''} onClick={() => onNavigate('revisiones')}>Revisiones</button>
      <button className={current === 'comments' ? 'active' : ''} onClick={() => onNavigate('comments')}>Comments</button>
    </nav>
  </aside>
);

const TableView = ({ columns, rows, emptyMessage }) => (
  <div className="table-wrap">
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((c) => <th key={c.key}>{c.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows && rows.length > 0 ? rows.map((r, idx) => (
          <tr key={r.id || r.nif || r.matricula || r.codigo || idx}>
            {columns.map(col => <td key={col.key}>{col.render ? col.render(r) : r[col.key]}</td>)}
          </tr>
        )) : (
          <tr><td colSpan={columns.length} className="empty">{emptyMessage}</td></tr>
        )}
      </tbody>
    </table>
  </div>
);

const CardGrid = ({ columns, rows, emptyMessage }) => (
  <div className="card-grid">
    {rows && rows.length > 0 ? rows.map((r, idx) => {
      const key = r.id || r.nif || r.matricula || r.codigo || idx;
      return (
        <article className="card" key={key}>
          {columns.map(col => (
            <div className="card-row" key={col.key}>
              <div className="card-label">{col.label}</div>
              <div className="card-value">{col.render ? col.render(r) : (r[col.key] ?? '-')}</div>
            </div>
          ))}
        </article>
      );
    }) : (
      <div className="empty-grid">{emptyMessage}</div>
    )}
  </div>
);

const App = () => {
  const [view, setView] = useState('clientes');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [clientes, setClientes] = useState([]);
  const [coches, setCoches] = useState([]);
  const [revisiones, setRevisiones] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState({});

  useEffect(() => {
    // load clientes by default
    fetchClientes();
    // prefetch comments (jsonplaceholder)
    fetchComments();
  }, []);

  const fetchClientes = async () => {
    setLoading(l => ({ ...l, clientes: true }));
    try {
      const res = await axios.get('http://localhost:5000/api/aprendices');
      setClientes(res.data || []);
    } catch (err) {
      console.error('clientes:', err.message || err);
      setClientes([]);
    } finally {
      setLoading(l => ({ ...l, clientes: false }));
    }
  };

  const fetchCoches = async () => {
    if (coches.length) return;
    setLoading(l => ({ ...l, coches: true }));
    try {
      const res = await axios.get('http://localhost:5000/api/carritos');
      setCoches(res.data || []);
    } catch (err) {
      console.error('coches:', err.message || err);
      setCoches([]);
    } finally {
      setLoading(l => ({ ...l, coches: false }));
    }
  };

  const fetchRevisiones = async () => {
    if (revisiones.length) return;
    setLoading(l => ({ ...l, revisiones: true }));
    try {
      const res = await axios.get('http://localhost:5000/api/revision');
      setRevisiones(res.data || []);
    } catch (err) {
      console.error('revisiones:', err.message || err);
      setRevisiones([]);
    } finally {
      setLoading(l => ({ ...l, revisiones: false }));
    }
  };

  const fetchComments = async () => {
    if (comments.length) return;
    setLoading(l => ({ ...l, comments: true }));
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/comments?_limit=50');
      setComments(res.data || []);
    } catch (err) {
      console.error('comments:', err.message || err);
      setComments([]);
    } finally {
      setLoading(l => ({ ...l, comments: false }));
    }
  };

  const navigate = (to) => {
    setView(to);
    setSidebarOpen(false);
    // lazy load data for each view
    if (to === 'clientes') fetchClientes();
    if (to === 'coches') fetchCoches();
    if (to === 'revisiones') fetchRevisiones();
    if (to === 'comments') fetchComments();
  };

  const clientesCols = [
    { key: 'nombre', label: 'Nombre' },
    { key: 'direccion', label: 'Dirección' },
    { key: 'telefono', label: 'Teléfono' },
  ];

  const cochesCols = [
    { key: 'matricula', label: 'Matrícula' },
    { key: 'marca', label: 'Marca' },
    { key: 'modelo', label: 'Modelo' },
    { key: 'precio', label: 'Precio' },
    { key: 'nombre_cliente', label: 'Cliente' },
  ];

  const revisionesCols = [
    { key: 'codigo', label: 'Código' },
    { key: 'matricula_coche', label: 'Matrícula' },
    { key: 'fecha_revision', label: 'Fecha' },
    { key: 'kilometraje', label: 'Km' },
    { key: 'descripcion', label: 'Detalle' },
    { key: 'importe', label: 'Importe' },
    { key: 'nombre_cliente', label: 'Cliente' },
  ];

  const commentsCols = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Nombre' },
    { key: 'email', label: 'Email' },
    { key: 'body', label: 'Comentario' },
  ];

  return (
    <div className="app-shell">
      <button className="hamburger" onClick={() => setSidebarOpen(true)} aria-label="Abrir menú">☰</button>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={navigate} current={view} />

      <main className="content">
        <header className="content-header">
          <h1>Aplicación de Gestión</h1>
          <p className="muted">Sección: {view}</p>
        </header>

        <section className="panel">
          {view === 'clientes' && (
            <>
              <h2>Clientes</h2>
              {loading.clientes ? <p>Cargando clientes...</p> : <CardGrid columns={clientesCols} rows={clientes} emptyMessage="No hay clientes" />}
            </>
          )}

          {view === 'coches' && (
            <>
              <h2>Coches</h2>
              {loading.coches ? <p>Cargando coches...</p> : <CardGrid columns={cochesCols} rows={coches} emptyMessage="No hay coches" />}
            </>
          )}

          {view === 'revisiones' && (
            <>
              <h2>Revisiones</h2>
              {loading.revisiones ? <p>Cargando revisiones...</p> : <CardGrid columns={revisionesCols} rows={revisiones} emptyMessage="No hay revisiones" />}
            </>
          )}

          {view === 'comments' && (
            <>
              <h2>Comments (jsonplaceholder)</h2>
              {loading.comments ? <p>Cargando comments...</p> : <CardGrid columns={commentsCols} rows={comments} emptyMessage="No hay comentarios" />}
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
