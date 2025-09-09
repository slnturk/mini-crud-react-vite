import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { api } from '../api/client';
import type { Post, User } from '../types';
import PostForm from '../components/PostForm';

type FilterType = 'all' | number;

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [filterUserId, setFilterUserId] = useState<FilterType>('all');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const [p, u] = await Promise.all([
          api.get<Post[]>('/posts?_limit=20'),
          api.get<User[]>('/users'),
        ]);
        if (mounted) {
          setPosts(p);
          setUsers(u);
        }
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

  const userById = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);
  const editingPost = useMemo(
    () => posts.find((p) => p.id === editingId) ?? null,
    [posts, editingId]
  );

  const visiblePosts = useMemo(
    () => (filterUserId === 'all' ? posts : posts.filter((p) => p.userId === filterUserId)),
    [posts, filterUserId]
  );

  async function handleCreate(values: { userId: number; title: string }) {
    const created = await api.post<Post>('/posts', values);
    const newId = created?.id ?? Math.max(0, ...posts.map((p) => p.id)) + 1;
    setPosts((prev) => [{ id: newId, userId: values.userId, title: values.title }, ...prev]);
    setCreating(false);
  }

  async function handleUpdate(values: { userId: number; title: string }) {
    if (!editingPost) return;
    await api.put<Post>(`/posts/${editingPost.id}`, { ...editingPost, ...values });
    setPosts((prev) => prev.map((p) => (p.id === editingPost.id ? { ...p, ...values } : p)));
    setEditingId(null);
  }

  async function handleDelete(id: number) {
    if (!window.confirm(`Post #${id} silinsin mi?`)) return;
    await api.delete(`/posts/${id}`);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <Layout>
      <div className="card">
        <div className="card-header">
          <h2>Posts</h2>
          <div className="row-actions">
            {!creating && editingId === null && (
              <button className="btn primary" onClick={() => setCreating(true)}>
                + Yeni Post
              </button>
            )}
            <select
              value={filterUserId === 'all' ? 'all' : String(filterUserId)}
              onChange={(e) => {
                const v = e.target.value;
                setFilterUserId(v === 'all' ? 'all' : Number(v));
              }}
            >
              <option value="all">Tümü (kullanıcı filtresi yok)</option>
              {users.map((u) => (
                <option key={u.id} value={String(u.id)}>
                  Sadece {u.name} (id:{u.id})
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && <p>Yükleniyor…</p>}
        {error && <p className="error">Hata: {error}</p>}

        {creating && (
          <div className="panel">
            <h3>Yeni Post</h3>
            <PostForm
              users={users}
              submitText="Oluştur"
              onSubmit={handleCreate}
              onCancel={() => setCreating(false)}
            />
          </div>
        )}

        {editingPost && (
          <div className="panel">
            <h3>Postu Düzenle (id: {editingPost.id})</h3>
            <PostForm
              users={users}
              initial={{ userId: editingPost.userId, title: editingPost.title }}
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
                <th>userId</th>
                <th>user (name)</th>
                <th>title</th>
                <th style={{ width: 160 }}>işlemler</th>
              </tr>
            </thead>
            <tbody>
              {visiblePosts.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.userId}</td>
                  <td>{userById.get(p.userId)?.name ?? '—'}</td>
                  <td>{p.title}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn" onClick={() => setEditingId(p.id)}>
                        Düzenle
                      </button>
                      <button className="btn danger" onClick={() => handleDelete(p.id)}>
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
