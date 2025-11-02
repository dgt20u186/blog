import {useRouter} from 'next/router';
import {useEffect, useState} from 'react';
import ReactMarkdown from 'react-markdown';

export default function PostPage() {
  const router = useRouter();
  const {slug} = router.query;
  const [post, setPost] = useState(null);

  useEffect(()=> {
    if (!slug) return;
    fetch(process.env.NEXT_PUBLIC_API_URL + '/api/posts/' + slug)
      .then(r=>r.json()).then(setPost).catch(()=>{});
  }, [slug]);

  if (!post) return <div>Loading...</div>;
  return (
    <article style={{padding:20}}>
      <h1>{post.title}</h1>
      <p>By {post.author.name} • {new Date(post.createdAt).toLocaleDateString()}</p>
      <ReactMarkdown>{post.content}</ReactMarkdown>
    </article>
  );
}
