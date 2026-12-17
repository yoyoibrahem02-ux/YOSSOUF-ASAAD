import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "../api/postsApi";
import { initialState, postsReducer } from "../assets/assets/postsReducer";
import FilterForm from "../components/FilterForm";
import PostList from "../components/PostList";

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [titleFilter, setTitleFilter] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      dispatch({ type: "FETCH_START" });
      try {
        const data = await fetchPosts(controller.signal);
        if (!controller.signal.aborted) {
          dispatch({ type: "FETCH_SUCCESS", payload: data });
        }
      } catch (err) {
        if (err.name === "AbortError" || controller.signal.aborted) return;
        dispatch({
          type: "FETCH_ERROR",
          payload: err instanceof Error ? err.message : "Failed to load posts.",
        });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const query = titleFilter.trim().toLowerCase();
  const filteredPosts = query
    ? state.posts.filter((post) => post.title.toLowerCase().includes(query))
    : state.posts;

  return (
    <main>
      <h1>Post Dashboard</h1>
      <FilterForm
        titleFilter={titleFilter}
        onTitleFilterChange={setTitleFilter}
      />

      {state.loading && <p>Loading posts...</p>}

      {!state.loading && state.error && <p>Error: {state.error}</p>}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p>No posts found.</p>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </main>
  );
}

export default App;
