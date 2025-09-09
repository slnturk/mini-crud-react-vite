import { Link } from 'react-router-dom';
import Layout from '../components/Layout';


export default function Home() {
return (
<Layout>
<div className="card">
<h2>Hoş geldin</h2>
<p>Bu sayfadan Users ve Posts listelerine gidebilirsin.</p>
<div className="links">
<Link className="btn primary" to="/users">Users'e Git</Link>
<Link className="btn" to="/posts">Posts'a Git</Link>
</div>
</div>
</Layout>
);
}