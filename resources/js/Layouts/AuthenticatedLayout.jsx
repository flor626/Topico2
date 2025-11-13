// resources/js/Components/AuthenticatedLayout.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import axios from 'axios';

export default function AuthenticatedLayout() {
  const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Obtener usuario autenticado desde API
    axios.get('/api/user', { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(() => {
        // Si no está autenticado, ir a login
        navigate('/login');
      });
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('/api/logout', {}, { withCredentials: true });
    } catch (e) {
      // ignore
    } finally {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-cyan-50">
      {/* Sidebar */}
      <nav className={`bg-[#7cdaf9] border-r border-gray-200 
        ${showingNavigationDropdown ? 'block' : 'hidden'} md:block 
        w-full md:w-64 md:h-auto absolute md:relative z-20`}>
        <div className="flex flex-col items-center p-4">
          <Link to="/" className="mb-2">
            <ApplicationLogo className="block h-10 w-auto" />
          </Link>

          <div className="text-center mb-4">
            <span className="block font-bold">{user?.name ?? '...'}</span>
            <span className="text-sm">{user?.email ?? ''}</span>
          </div>

          <Dropdown>
            <Dropdown.Trigger>
              <button className="mt-1">
                <svg className="h-5 w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </Dropdown.Trigger>

            <Dropdown.Content>
              <button
                className="w-full text-left px-4 py-2 hover:bg-gray-200"
                onClick={() => navigate('/profile')}
              >
                Perfil
              </button>
              <button
                className="w-full text-left px-4 py-2 hover:bg-gray-200"
                onClick={handleLogout}
              >
                Cerrar Sesión
              </button>
            </Dropdown.Content>
          </Dropdown>

          <div className="flex flex-col space-y-4 mt-6 w-full">
            <NavLink to="/dashboard" className={({isActive}) => isActive ? 'font-bold px-4 py-2 bg-white rounded' : 'px-4 py-2'}>
              Principal
            </NavLink>

            <NavLink to="/atencion" className={({isActive}) => isActive ? 'font-bold px-4 py-2 bg-white rounded' : 'px-4 py-2'}>
              Atenciones
            </NavLink>

            <NavLink to="/paciente" className={({isActive}) => isActive ? 'font-bold px-4 py-2 bg-white rounded' : 'px-4 py-2'}>
              Pacientes
            </NavLink>

            <NavLink to="/medicamento" className={({isActive}) => isActive ? 'font-bold px-4 py-2 bg-white rounded' : 'px-4 py-2'}>
              Medicamentos
            </NavLink>

            <NavLink to="/material" className={({isActive}) => isActive ? 'font-bold px-4 py-2 bg-white rounded' : 'px-4 py-2'}>
              Materiales
            </NavLink>

            <NavLink to="/cita" className={({isActive}) => isActive ? 'font-bold px-4 py-2 bg-white rounded' : 'px-4 py-2'}>
              Citas
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Botón Hamburguesa */}
      <button
        className="md:hidden p-4 bg-[#7cdaf9] text-black focus:outline-none z-30"
        onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col overflow-x-hidden">
        <header className="bg-[#0cb7f2] text-white p-4 text-center">
          <h2 className="text-lg font-bold">Unidad de Bienestar y Empleabilidad</h2>
          <h1 className="text-2xl md:text-3xl font-bold">SERVICIO MÉDICO (TÓPICO)</h1>
        </header>

        <main className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
