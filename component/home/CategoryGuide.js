import React from "react";
import { CATEGORIES } from "@/component/utils/categories";

// What belongs where, so that four categories are enough for any post.
const EXAMPLES = {
  Community:
    "Local news, events, groups and clubs, announcements, lost and found, ride sharing, volunteering and questions for your neighbours.",
  Dating:
    "Friendship, dating and meeting new people for activities and shared interests.",
  Marketplace:
    "Anything you sell, buy, swap, rent or give away: phones and electronics, furniture, clothes, vehicles, rooms and property.",
  Services:
    "Work you offer or need: jobs, repairs, cleaning, moving, tutoring, design, IT and other local or professional services.",
};

const CategoryGuide = () => (
  <section style={{ margin: "32px 0 8px", color: "var(--text)" }}>
    <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "6px" }}>
      Four categories for every kind of post
    </h2>
    <p style={{ color: "var(--text-secondary)", marginBottom: "14px" }}>
      Other classified sites split ads into dozens of categories. On Parag four
      are enough, so you always know where to post and where to look.
    </p>
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'>
      {CATEGORIES.map((name) => (
        <div
          key={name}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <h3 style={{ fontWeight: 700, marginBottom: "6px" }}>{name}</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            {EXAMPLES[name]}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default CategoryGuide;
