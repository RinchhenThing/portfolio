import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight } from "react-icons/ai";
import "./Blog.css";

// This file is now automatically updated by your script!
import posts from "../content/posts.json"; 

// Your Medium username, without the @
const MEDIUM_USERNAME = "thingrinchhen";
const PROFILE = `https://medium.com/@${MEDIUM_USERNAME}`;
const FEED = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  `https://medium.com/feed/@${MEDIUM_USERNAME}`
)}`;

function Blog() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(FEED)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "ok") setArticles(data.items);
      })
      .catch((err) => console.error("Could not load Medium articles:", err));
  }, []);

  return (
    <section className="blog-section">
      <Container>
        <h1 className="blog-heading">
          Technical <strong className="purple">Notes</strong>
        </h1>
        <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
          {posts.map((post) => (
            <Col md={4} key={post.slug} className="blog-card-col">
              <Link to={`/blog/${post.slug}`} className="fancy-card">
                <div className="card-content">
                  <span className="post-category">{post.category}</span>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-description">
                    {String(post.date).slice(0, 10)} — Explore my technical notes.
                  </p>
                  <div className="card-footer">
                    <span>Read More</span>
                    <AiOutlineArrowRight />
                  </div>
                </div>
              </Link>
            </Col>
          ))}

          {articles.map((article) => (
            <Col md={4} key={article.guid} className="blog-card-col">
              <a href={article.link} target="_blank" rel="noreferrer" className="fancy-card">
                <div className="card-content">
                  <span className="post-category">Medium</span>
                  <h3 className="post-title">{article.title}</h3>
                  <p className="post-description">{article.pubDate.slice(0, 10)}</p>
                  <div className="card-footer">
                    <span>Read on Medium</span>
                    <AiOutlineArrowRight />
                  </div>
                </div>
              </a>
            </Col>
          ))}
        </Row>

        <div className="text-center pb-5">
          <a href={PROFILE} target="_blank" rel="noreferrer" className="btn btn-outline-light">
            View all on Medium
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Blog;
