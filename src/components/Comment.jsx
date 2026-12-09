import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';

export const REMOVE_COMMENT = gql`
  mutation remove($id: Int!) {
    removeComment(id: $id)
  }
`;

function Comment({ id, email, body, onRemoved }) {
  const [removeComment] = useMutation(REMOVE_COMMENT, {
    onCompleted: () => onRemoved(),
  });

  return (
    <div>
      <strong style={{ color: '#369' }}>{email}</strong> wrote:
      <button
        type="button"
        className="removeButton"
        aria-label="Remove comment"
        onClick={() =>
          removeComment({ variables: { id } }).catch((err) =>
            console.error('Could not remove the comment', err),
          )
        }
      >
        x
      </button>
      <p>{body}</p>
      <hr />
    </div>
  );
}

export default Comment;
