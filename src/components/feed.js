import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import companies from "../data/psuedo_data";

const updateMessages = [
  "Launched a new product line designed for everyday small businesses.",
  "Sharing a limited-time discount for our loyal customers.",
  "Announcing new store hours and faster delivery options.",
  "Introducing a smart way to shop with contactless pickup.",
  "Celebrating a customer milestone with a fresh seasonal collection.",
  "Rolling out a new service package for local entrepreneurs.",
  "Partnering with community vendors to bring you exclusive offers.",
  "Posting behind-the-scenes moments from our latest launch.",
];

const randomItems = (items, count) => {
  const shuffled = [...items].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const Feed = () => {
  const followedBusinessIds = useMemo(() => [], []); // mock: no followed businesses yet

  const feedItems = useMemo(() => {
    const source =
      followedBusinessIds.length > 0
        ? companies.filter((item) => followedBusinessIds.includes(item.id))
        : randomItems(companies, 6);

    return source.map((business, index) => ({
      ...business,
      update: updateMessages[index % updateMessages.length],
      postTime: `${2 + index}h ago`,
    }));
  }, [followedBusinessIds]);

  return (
    <section className="feed">
      <div className="section-heading">
        <h2>Business Feed</h2>
        <p>
          Stay updated with posts and announcements from the businesses you follow.
          If you&apos;re not following anyone yet, here are some random updates to explore.
        </p>
      </div>

      {followedBusinessIds.length === 0 && (
        <div className="feed-notice">
          You are not following any businesses yet. Enjoy these random business updates.
        </div>
      )}

      <div className="feed-grid">
        {feedItems.map((item) => (
          <Link
            className="feed-card-link"
            to={`/business/${item.id}`}
            key={item.id}
          >
            <article className="feed-card">
              <img src={item.imageUrl} alt={item.companyName} />
              <div className="feed-card-body">
                <div className="feed-card-badge">{item.category}</div>
                <h3>{item.companyName}</h3>
                <p>{item.update}</p>
                <div className="feed-meta">
                  <span>{item.location}</span>
                  <span>{item.postTime}</span>
                </div>
                <div className="feed-author">Posted by {item.ceoName}</div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Feed;
