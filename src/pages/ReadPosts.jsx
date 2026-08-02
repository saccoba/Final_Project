import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../client'
import PostCard from '../components/PostCard'
import LoadingSpinner from '../components/LoadingSpinner'

function ReadPosts() {
  const [posts, setPosts] = useState([])
  const [searchTitle, setSearchTitle] = useState('')
  const [sortOption, setSortOption] = useState('newest')
  const [flagFilter, setFlagFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  const [showFullFeed, setShowFullFeed] = useState(
    localStorage.getItem('show-full-feed') === 'true'
  )

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      setErrorMessage('')

      let query = supabase
        .from('posts')
        .select('*')

      if (sortOption === 'upvotes') {
        query = query.order('upvotes', {
          ascending: false,
        })
      } else {
        query = query.order('created_at', {
          ascending: false,
        })
      }

      const { data, error } = await query

      if (error) {
        console.error('Supabase error:', error)
        setErrorMessage('The posts could not be loaded.')
        setPosts([])
      } else {
        setPosts(data || [])
      }

      setLoading(false)
    }

    fetchPosts()
  }, [sortOption])

  useEffect(() => {
    localStorage.setItem(
      'show-full-feed',
      String(showFullFeed)
    )
  }, [showFullFeed])

  const filteredPosts = useMemo(() => {
    const searchValue = searchTitle.trim().toLowerCase()

    return posts.filter((post) => {
      const matchesTitle = (post.title || '')
        .toLowerCase()
        .includes(searchValue)

      const matchesFlag =
        flagFilter === 'All' ||
        post.flag === flagFilter

      return matchesTitle && matchesFlag
    })
  }, [posts, searchTitle, flagFilter])

  if (loading) {
    return (
      <LoadingSpinner message="Loading posts..." />
    )
  }

  return (
    <main className="page-container">
      <h1>Community Feed</h1>

      <section className="feed-controls">
        <div className="form-group">
          <label htmlFor="post-search">
            Search by Title
          </label>

          <input
            id="post-search"
            type="search"
            placeholder="Search posts..."
            value={searchTitle}
            onChange={(event) =>
              setSearchTitle(event.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label htmlFor="flag-filter">
            Filter by Post Type
          </label>

          <select
            id="flag-filter"
            value={flagFilter}
            onChange={(event) =>
              setFlagFilter(event.target.value)
            }
          >
            <option value="All">All Types</option>
            <option value="Discussion">
              Discussion
            </option>
            <option value="Question">
              Question
            </option>
            <option value="Opinion">
              Opinion
            </option>
            <option value="News">
              News
            </option>
          </select>
        </div>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showFullFeed}
            onChange={(event) =>
              setShowFullFeed(event.target.checked)
            }
          />

          Show post content and images in the feed
        </label>

        <div className="sort-buttons">
          <button
            type="button"
            className={
              sortOption === 'newest'
                ? 'sort-button selected'
                : 'sort-button'
            }
            onClick={() => setSortOption('newest')}
          >
            Newest
          </button>

          <button
            type="button"
            className={
              sortOption === 'upvotes'
                ? 'sort-button selected'
                : 'sort-button'
            }
            onClick={() => setSortOption('upvotes')}
          >
            Most Upvoted
          </button>
        </div>
      </section>

      {errorMessage && (
        <p className="error-message">
          {errorMessage}
        </p>
      )}

      {filteredPosts.length === 0 ? (
        <p>
          {posts.length === 0
            ? 'No posts available.'
            : 'No posts match your search or filter.'}
        </p>
      ) : (
        <section className="post-feed">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              showFullFeed={showFullFeed}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default ReadPosts