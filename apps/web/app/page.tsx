import styles from "./page.module.css";

const userSamples = [
  {
    id: "USR-001",
    name: "Ava Patel",
    email: "ava@example.com",
    status: "Active",
  },
  {
    id: "USR-002",
    name: "Noah Carter",
    email: "noah@example.com",
    status: "Pending",
  },
];

const postSamples = [
  {
    id: "POST-104",
    title: "Product launch checklist",
    author: "Ava Patel",
    published: "Published",
  },
  {
    id: "POST-105",
    title: "Notes for next sprint",
    author: "Noah Carter",
    published: "Draft",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>User And Post Workspace</p>
        <h1>Simple screens for creating users, checking profiles, and planning posts.</h1>
        <p className={styles.lead}>
          This is a clean frontend mockup only. The forms are ready for you to connect
          to the backend later.
        </p>
        <div className={styles.heroMeta}>
          <span>4 ready sections</span>
          <span>No API connected yet</span>
          <span>Responsive layout</span>
        </div>
      </div>

      <main className={styles.grid}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <p className={styles.kicker}>Create User</p>
              <h2>Add a new user profile</h2>
            </div>
            <span className={styles.badge}>Form</span>
          </div>

          <form className={styles.form}>
            <label className={styles.field}>
              <span>Name</span>
              <input type="text" placeholder="Enter full name" />
            </label>

            <label className={styles.field}>
              <span>Email</span>
              <input type="email" placeholder="name@example.com" />
            </label>

            <div className={styles.actions}>
              <button type="button" className={styles.primaryButton}>
                Create User
              </button>
              <button type="reset" className={styles.secondaryButton}>
                Clear
              </button>
            </div>
          </form>
        </section>

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <p className={styles.kicker}>Get User</p>
              <h2>Search one user</h2>
            </div>
            <span className={styles.badge}>Preview</span>
          </div>

          <form className={styles.form}>
            <label className={styles.field}>
              <span>User ID</span>
              <input type="text" placeholder="Search by user id" />
            </label>

            <button type="button" className={styles.primaryButton}>
              Get User
            </button>
          </form>

          <div className={styles.previewStack}>
            {userSamples.map((user) => (
              <article key={user.id} className={styles.previewCard}>
                <div>
                  <p className={styles.previewLabel}>{user.id}</p>
                  <h3>{user.name}</h3>
                </div>
                <span className={styles.status}>{user.status}</span>
                <p className={styles.previewText}>{user.email}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.card} ${styles.wideCard}`}>
          <div className={styles.cardHeader}>
            <div>
              <p className={styles.kicker}>Create Post</p>
              <h2>Draft a post for a selected user</h2>
            </div>
            <span className={styles.badge}>Editor</span>
          </div>

          <form className={styles.form}>
            <div className={styles.twoColumn}>
              <label className={styles.field}>
                <span>Title</span>
                <input type="text" placeholder="Post title" />
              </label>

              <label className={styles.field}>
                <span>Author ID</span>
                <input type="text" placeholder="Attach user id" />
              </label>
            </div>

            <label className={styles.field}>
              <span>Content</span>
              <textarea rows={5} placeholder="Write the post content here..." />
            </label>

            <label className={styles.checkboxRow}>
              <input type="checkbox" />
              <span>Mark this post as published</span>
            </label>

            <div className={styles.actions}>
              <button type="button" className={styles.primaryButton}>
                Create Post
              </button>
              <button type="reset" className={styles.secondaryButton}>
                Reset
              </button>
            </div>
          </form>
        </section>

        <section className={`${styles.card} ${styles.wideCard}`}>
          <div className={styles.cardHeader}>
            <div>
              <p className={styles.kicker}>User Posts</p>
              <h2>Fetch all posts by one user</h2>
            </div>
            <span className={styles.badge}>List</span>
          </div>

          <form className={styles.filterBar}>
            <label className={styles.field}>
              <span>Author ID</span>
              <input type="text" placeholder="Enter author id" />
            </label>

            <button type="button" className={styles.primaryButton}>
              Fetch Posts
            </button>
          </form>

          <div className={styles.postList}>
            {postSamples.map((post) => (
              <article key={post.id} className={styles.postItem}>
                <div>
                  <p className={styles.previewLabel}>{post.id}</p>
                  <h3>{post.title}</h3>
                  <p className={styles.previewText}>Author: {post.author}</p>
                </div>
                <span className={styles.status}>{post.published}</span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
