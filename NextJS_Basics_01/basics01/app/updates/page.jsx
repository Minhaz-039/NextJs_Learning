"use client";

import { useState } from "react";
import posts from "./posts";

function Updates() {
    const [updates, setUpdates] = useState(posts);


  return (
    <>
    <div>From this page you can get all the updates</div>
    <div>
        <p>Here are the lists : </p>
        <ul>
            {updates.map((post) => (
                <li key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                </li>
            ))}
        </ul>
    </div>
    </>
  )
}

export default Updates;
