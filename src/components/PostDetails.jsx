import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router';
import Comment from './Comment';
import CommentForm from './CommentForm';

export const POST_DETAILS = gql`
  query getPost($id: Int!) {
    post(id: $id) {
      id
      title
      body
      comments {
        id
        email
        body
      }
    }
  }
`;

function Post({ title, id, body, comments = [], refetch }) {
  return (
    <div>
      <h2>{title}</h2>
      <p className="post-body">{body}</p>
      <Link to="/">Back</Link>
      <h4>Add Comment:</h4>
      <CommentForm postId={id} onAdded={refetch} />
      <h4>Comments:</h4>
      {comments
        .slice()
        .reverse()
        .map((comment) => (
          <Comment key={comment.id} {...comment} onRemoved={refetch} />
        ))}
      <Link to="/">Back</Link>
    </div>
  );
}

function PostDetails() {
  const { id } = useParams();
  // The route param is a string, the schema wants an Int.
  const { loading, error, data, refetch } = useQuery(POST_DETAILS, {
    variables: { id: Number(id) },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">Error :(</p>;
  if (!data.post) return <p>Post not found.</p>;

  return <Post {...data.post} refetch={refetch} />;
}

export default PostDetails;
