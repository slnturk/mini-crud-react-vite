import { useState } from 'react';
import type { User } from '../types';


type Values = { userId: number; title: string };


type Props = {
users: User[];
initial?: Values;
onSubmit: (values: Values) => void;
onCancel?: () => void;
submitText?: string;
};


export default function PostForm({ users, initial, onSubmit, onCancel, submitText = 'Kaydet' }: Props) {
const [values, setValues] = useState<Values>({
userId: initial?.userId ?? (users[0]?.id ?? 1),
title: initial?.title ?? '',
});


function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
const { name, value } = e.target;
setValues(prev => ({ ...prev, [name]: name === 'userId' ? Number(value) : value }));
}


function handleSubmit(e: React.FormEvent) {
e.preventDefault();
onSubmit(values);
}


return (
<form className="form" onSubmit={handleSubmit}>
<div className="grid">
<label>
<span>Kullanıcı</span>
<select name="userId" value={values.userId} onChange={handleChange}>
{users.map(u => (
<option key={u.id} value={u.id}>{u.name} (id: {u.id})</option>
))}
</select>
</label>
<label>
<span>Başlık</span>
<input name="title" value={values.title} onChange={handleChange} required />
</label>
</div>
<div className="actions">
<button type="submit" className="btn primary">{submitText}</button>
{onCancel && <button type="button" className="btn" onClick={onCancel}>Vazgeç</button>}
</div>
</form>
);
}