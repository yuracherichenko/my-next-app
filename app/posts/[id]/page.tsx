interface Props {
    params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: Props) {
    const { id } = await params;

    const posts = [
        { id: '1', title: 'Первый пост', text: 'Текст первого поста' },
        { id: '2', title: 'Второй пост', text: 'Текст второго поста' },
        { id: '3', title: 'Третий пост', text: 'Текст третьего поста' },
    ];

    const post = posts.find(p => p.id === id);

    return (
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-4">{post?.title}</h1>
            <p className="text-gray-600">{post?.text}</p>
        </div>
    );
}