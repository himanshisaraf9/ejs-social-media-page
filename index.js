const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: uuidv4(),
    username: "himanshisaraf",
    content:
      "A small reminder: you don't have to figure everything out at once. Progress is progress, even if it's just one line of code a day.",
  },
  {
    id: uuidv4(),
    username: "tejalagarwal",
    content:
      "Our college should organise more hackathons. They're such a fun way to learn new technologies, meet people and build something together.",
  },
  {
    id: uuidv4(),
    username: "tanya",
    content:
      "Got selected for my first internship today!! All those applications and interview preparations finally paid off. Never give up!",
  },
];

// Home page / Display all posts
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

// To add a new post
app.get("/posts/new", (req, res) => {
  res.render("new.ejs", {
    error: null,
    username: "",
    content: "",
  });
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  username = String(username ?? "").trim();
  content = String(content ?? "").trim();

  // Check for empty fields
  if (!username || !content) {
    return res.status(400).render("new.ejs", {
      error: "Username and post content cannot be empty!",
      username,
      content,
    });
  }

  let id = uuidv4();
  posts.push({ id, username, content });

  res.redirect("/posts");
});

// To see an individual post w.r.t id
app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("show.ejs", { post });
});

// To edit content of some post
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  let content = String(req.body.content ?? "").trim();

  if (!content) {
    return res.status(400).render("edit.ejs", {
      post,
      content,
      error: "Post content cannot be empty!",
    });
  }

  post.content = content;
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("edit.ejs", {
    post,
    content: post.content,
    error: null,
  });
});

// To delete a specific post
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

// App is listening
app.listen(port, () => {
  console.log(`Listening to port: ${port}`);
});
