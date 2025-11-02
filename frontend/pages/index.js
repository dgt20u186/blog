import Link from 'next/link';
import {useEffect, useState} from 'react';

export default function Home() {
  const [posts, setPosts] = useState([]);
  useEffect(()=> {
    fetch(process.env.NEXT_PUBLIC_API_URL + '/api/posts')
      .then(r=>r.json()).then(setPosts).catch(()=>{});
  }, []);
  return (
    <main style={{padding:20}}>
      <h1>Blog — demo</h1>
      <ul>
        {posts.map(p=>(
          <li key={p.id}><Link href={'/posts/'+p.slug}><a>{p.title}</a></Link></li>
        ))}
      </ul>
      <p>If backend not running, start the backend at http://localhost:4000</p>
    </main>
  )
}
