import { MockLink } from '@apollo/client/testing';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import { createClient } from './apolloClient';
import { ADD_COMMENT } from './components/CommentForm';
import { REMOVE_COMMENT } from './components/Comment';
import { POST_DETAILS } from './components/PostDetails';
import { POST_LIST } from './components/PostList';

const post = (comments) => ({
  __typename: 'Post',
  id: 3,
  title: 'A post',
  body: 'The body',
  comments: comments.map(([id, email, body]) => ({
    __typename: 'Comment',
    id,
    email,
    body,
  })),
});

function renderApp(path, mocks) {
  const Router = (props) => <MemoryRouter initialEntries={[path]} {...props} />;
  return render(
    <App client={createClient(new MockLink(mocks))} Router={Router} />,
  );
}

describe('post list', () => {
  const posts = [
    { __typename: 'Post', id: 1, title: 'First post' },
    { __typename: 'Post', id: 2, title: 'Second post' },
  ];

  it('redirects / to /posts and links each post to its page', async () => {
    renderApp('/', [
      { request: { query: POST_LIST }, result: { data: { posts } } },
    ]);
    const link = await screen.findByRole('link', { name: /second post/i });
    expect(link).toHaveAttribute('href', '/post/2');
  });

  it('shows an error when the API is unreachable', async () => {
    renderApp('/posts', [
      { request: { query: POST_LIST }, error: new Error('network down') },
    ]);
    expect(await screen.findByRole('alert')).toHaveTextContent('Error');
  });
});

describe('post details', () => {
  it('queries with an Int id taken from the route and lists the comments newest first', async () => {
    renderApp('/post/3', [
      {
        request: { query: POST_DETAILS, variables: { id: 3 } },
        result: {
          data: {
            post: post([
              [1, 'a@x.com', 'older'],
              [2, 'b@x.com', 'newer'],
            ]),
          },
        },
      },
    ]);
    expect(
      await screen.findByRole('heading', { name: 'A post' }),
    ).toBeInTheDocument();
    const bodies = screen
      .getAllByText(/older|newer/)
      .map((node) => node.textContent);
    expect(bodies).toEqual(['newer', 'older']);
  });

  it('adds a comment, omitting an empty email, and refetches', async () => {
    const user = userEvent.setup();
    const detailsMock = (comments) => ({
      request: { query: POST_DETAILS, variables: { id: 3 } },
      result: { data: { post: post(comments) } },
    });
    const added = vi.fn(() => ({
      data: { addComment: { __typename: 'Comment', id: 9 } },
    }));
    renderApp('/post/3', [
      detailsMock([]),
      {
        request: {
          query: ADD_COMMENT,
          variables: { postId: 3, comment: { name: 'Ana', body: 'Nice post' } },
        },
        result: added,
      },
      detailsMock([[9, 'ana@x.com', 'Nice post']]),
    ]);

    await user.type(await screen.findByLabelText('Name'), 'Ana');
    await user.type(screen.getByLabelText('Comment'), 'Nice post');
    await user.click(screen.getByRole('button', { name: 'Send!' }));

    await waitFor(() => expect(added).toHaveBeenCalledOnce());
    expect(
      await screen.findByText('Nice post', { selector: 'p' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  it('removes a comment and refetches', async () => {
    const user = userEvent.setup();
    const removed = vi.fn(() => ({ data: { removeComment: true } }));
    renderApp('/post/3', [
      {
        request: { query: POST_DETAILS, variables: { id: 3 } },
        result: { data: { post: post([[5, 'c@x.com', 'bye']]) } },
      },
      {
        request: { query: REMOVE_COMMENT, variables: { id: 5 } },
        result: removed,
      },
      {
        request: { query: POST_DETAILS, variables: { id: 3 } },
        result: { data: { post: post([]) } },
      },
    ]);

    await user.click(
      await screen.findByRole('button', { name: 'Remove comment' }),
    );
    await waitFor(() => expect(removed).toHaveBeenCalledOnce());
    await waitFor(() =>
      expect(screen.queryByText('bye')).not.toBeInTheDocument(),
    );
  });
});
