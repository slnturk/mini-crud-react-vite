import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { api } from '../api/client';
import type { User } from '../types';
import UserForm from '../components/UserForm';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const data = await api.get<User[]>('/users');
        if (mounted) setUsers(data);
      } catch (e) {
        if (mounted) setError((e as Error).message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const editingUser = useMemo(
    () => users.find((u) => u.id === editingId) ?? null,
    [users, editingId]
  );

  async function handleCreate(values: { name: string; username: string; email: string }) {
    // JSONPlaceholder kalıcı yazmaz; UI'da state'i güncelliyoruz
    const created = await api.post<User>('/users', values);
    const newId = created?.id ?? Math.max(0, ...users.map((u) => u.id)) + 1;
    setUsers((prev) => [...prev, { id: newId, ...values }]);
    setCreating(false);
  }

  async function handleUpdate(values: { name: string; username: string; email: string }) {
    if (!editingUser) return;
    await api.put<User>(`/users/${editingUser.id}`, { ...editingUser, ...values });
    setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u)));
    setEditingId(null);
  }

  async function handleDelete(id: number) {
    if (!window.confirm(`Kullanıcı #${id} silinsin mi?`)) return;
    await api.delete(`/users/${id}`);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  return (
    <Layout>
      <div className="card">
        <div className="card-header">
          <h2>Users</h2>
          {!creating && editingId === null && (
            <button className="btn primary" onClick={() => setCreating(true)}>
              + Yeni Kullanıcı
            </button>
          )}
        </div>

        {loading && <p>Yükleniyor…</p>}
        {error && <p className="error">Hata: {error}</p>}

        {creating && (
          <div className="panel">
            <h3>Yeni Kullanıcı</h3>
            <UserForm submitText="Oluştur" onSubmit={handleCreate} onCancel={() => setCreating(false)} />
          </div>
        )}

        {editingUser && (
          <div className="panel">
            <h3>Kullanıcıyı Düzenle (id: {editingUser.id})</h3>
            <UserForm
              initial={{ name: editingUser.name, username: editingUser.username, email: editingUser.email }}
              submitText="Güncelle"
              onSubmit={handleUpdate}
              onCancel={() => setEditingId(null)}
            />
          </div>
        )}

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>id</th>
                <th>name</th>
                <th>username</th>
                <th>email</th>
                <th style={{ width: 160 }}>işlemler</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn" onClick={() => setEditingId(u.id)}>
                        Düzenle
                      </button>
                      <button className="btn danger" onClick={() => handleDelete(u.id)}>
                        Sil
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
