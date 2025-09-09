import { NavLink } from 'react-router-dom'
import type { PropsWithChildren } from 'react'

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="container">
      <header className="header">
        <h1>Mini CRUD • JSONPlaceholder</h1>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>Home</NavLink>
          <NavLink to="/users" className={({ isActive }) => (isActive ? 'active' : undefined)}>Users</NavLink>
          <NavLink to="/posts" className={({ isActive }) => (isActive ? 'active' : undefined)}>Posts</NavLink>
        </nav>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">Sample app for case study • React + TS + Vite</footer>
    </div>
  )
}
