import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';

export const ADD_COMMENT = gql`
  mutation add($postId: Int!, $comment: CommentInput!) {
    addComment(postId: $postId, comment: $comment) {
      id
    }
  }
`;

function CommentForm({ postId, onAdded }) {
  const [addComment] = useMutation(ADD_COMMENT, {
    onCompleted: () => onAdded(),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const comment = { name: data.get('name'), body: data.get('body') };
    // The email is optional in the schema: leave it out instead of sending an empty string.
    if (data.get('email')) comment.email = data.get('email');
    try {
      await addComment({ variables: { postId, comment } });
      form.reset();
    } catch (err) {
      alert('Error adding comment!');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <br />
      <input id="name" name="name" type="text" required maxLength={200} />
      <br />
      <label htmlFor="email">Email</label>
      <br />
      <input id="email" name="email" type="email" />
      <br />
      <label htmlFor="body">Comment</label>
      <br />
      <textarea
        rows="5"
        cols="100"
        id="body"
        name="body"
        required
        maxLength={5000}
      />
      <br />
      <br />
      <button>Send!</button>
    </form>
  );
}

export default CommentForm;
