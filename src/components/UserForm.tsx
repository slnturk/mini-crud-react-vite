import { useState } from 'react';


type Values = { name: string; username: string; email: string };


type Props = {
initial?: Values;
onSubmit: (values: Values) => void;
onCancel?: () => void;
submitText?: string;
};


export default function UserForm({ initial, onSubmit, onCancel, submitText = 'Kaydet' }: Props) {
const [values, setValues] = useState<Values>({
name: initial?.name ?? '',
username: initial?.username ?? '',
email: initial?.email ?? '',
});


function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
const { name, value } = e.target;
setValues(prev => ({ ...prev, [name]: value }));
}


function handleSubmit(e: React.FormEvent) {
e.preventDefault();
onSubmit(values);
}


return (
<form className="form" onSubmit={handleSubmit}>
<div className="grid">
<label>
<span>Ad Soyad</span>
<input name="name" value={values.name} onChange={handleChange} required />
</label>
<label>
<span>Kullanıcı Adı</span>
<input name="username" value={values.username} onChange={handleChange} required />
</label>
<label>
<span>E‑posta</span>
<input type="email" name="email" value={values.email} onChange={handleChange} required />
</label>
</div>
<div className="actions">
<button type="submit" className="btn primary">{submitText}</button>
{onCancel && <button type="button" className="btn" onClick={onCancel}>Vazgeç</button>}
</div>
</form>
);
}