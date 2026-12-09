import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Link } from 'react-router';
import './PostList.css';

export const POST_LIST = gql`
  query getPosts {
    posts {
      id
      title
    }
  }
`;

function PostListItem({ title, id }) {
  return (
    <li>
      <Link to={`/post/${id}`}>
        <span className="badge">{id}</span> {title}
      </Link>
    </li>
  );
}

function PostList() {
  const { loading, error, data } = useQuery(POST_LIST);

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">Error :(</p>;

  return (
    <div>
      <h2>Posts</h2>
      <ul className="posts">
        {data.posts.map((post) => (
          <PostListItem key={post.id} {...post} />
        ))}
      </ul>
    </div>
  );
}

export default PostList;
