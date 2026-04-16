import Link from 'next/link';

const posts = [
  { id: 1, title: 'Первый пост', text: 'Текст первого поста' },
  { id: 2, title: 'Второй пост', text: 'Текст второго поста' },
  { id: 3, title: 'Третий пост', text: 'Текст третьего поста' },
];

export default function Home() {
  return (
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Мой блог</h1>
        {posts.map(post => (
            <div key={post.id} className="border p-4 mb-4 rounded-lg">
              <Link href={`/posts/${post.id}`}>
                <h2 className="text-xl font-semibold hover:text-blue-500">{post.title}</h2>
              </Link>
            </div>
        ))}
      </div>
  );
}