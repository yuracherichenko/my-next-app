
interface Post {
    id: number,
    userId : number,
    title: string,
    body: string,
}

export default async function Home() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts: Post[] = await res.json();

    return (
      <div>
          {posts.map((post) => (
              <div key={post.id}>{post.title}</div>
          ))}
      </div>
    )
}