# Web Development Final Project - TechConnect Hub

Submitted by: **Mohamed Alie Conteh**

This web app is a community discussion platform where users can create posts, ask questions, share projects, upload images, comment on discussions, upvote posts, and connect with other learners. Users can browse discussions, search and filter posts, customize their feed, and showcase projects with GitHub repositories, live demo links, videos, and technology stacks.

Time spent: **35+ hours** spent in total

---

## Required Features

The following **required** functionality is completed:

- [x] **Web app includes a create form that allows the user to create posts**
  - [x] Form requires users to add a post title
  - [x] Users can optionally add:
    - additional textual content
    - upload an image from their local machine

- [x] **Web app includes a home feed displaying previously created posts**
  - [x] Home feed displays all previously created posts
  - [x] By default, each post displays:
    - creation time
    - title
    - upvote count
  - [x] Clicking a post opens a dedicated details page

- [x] **Users can view posts in different ways**
  - [x] Sort posts by creation time
  - [x] Sort posts by upvote count
  - [x] Search posts by title

- [x] **Users can interact with each post**
  - [x] Individual post page displays:
    - full content
    - uploaded image
    - comments
  - [x] Users can leave comments
  - [x] Users can upvote posts an unlimited number of times

- [x] **Users can edit or delete their posts**
  - [x] Existing posts can be edited
  - [x] Existing posts can be deleted

---

## Optional Features

The following **optional** functionality is completed:

- [x] **Pseudo-authentication**
  - [x] Each visitor is automatically assigned a unique user ID
  - [x] Only the original author can edit or delete their own posts and comments

- [x] **Reposts**
  - [x] Users can create reposts by referencing another post ID
  - [x] Original post appears on the repost page as a discussion thread

- [x] **Interface customization**
  - [x] Users can choose whether the home feed displays only titles or full content and images

- [x] **Additional post characteristics**
  - [x] Upload images directly from the local machine
  - [x] Share YouTube or other web videos
  - [x] Choose post flags:
    - Discussion
    - Question
    - Opinion
    - News
    - Project
  - [x] Filter posts by category

- [x] **Loading animation**
  - [x] Loading spinner is displayed whenever data is being retrieved

---

## Additional Features

Additional functionality implemented includes:

- [x] Modern TechConnect Hub user interface
- [x] Responsive design for desktop and mobile devices
- [x] Beautiful gradient background with glassmorphism styling
- [x] Sticky navigation bar
- [x] Project showcase posts
- [x] GitHub repository links for projects
- [x] Live demo links for projects
- [x] Project technology stack display
- [x] Project status badges (Planning, In Progress, Completed)
- [x] Image preview before uploading
- [x] Improved post cards with hover animations
- [x] Dynamic badges for post categories
- [x] Feed filtering and sorting
- [x] Search functionality
- [x] Responsive image display
- [x] User-friendly error handling
- [x] Loading states throughout the application

---

## Video Walkthrough

Here's a walkthrough of the implemented user stories:

<img src="src/assets/Walkthrought7.gif" />

GIF created with **ScreenToGif**

---

## Notes

One of the biggest challenges during development was implementing image uploads using Supabase Storage and configuring the appropriate Row Level Security (RLS) policies. Another challenge was transitioning the original Crewmate Builder project into a full-featured community discussion platform while maintaining clean routing, reusable React components, and efficient state management. Designing an attractive user interface and implementing advanced features such as project posts, pseudo-authentication, reposting, filtering, and loading animations also required significant planning and debugging.

---

## License

    Copyright 2026 Conteh Mohamed Alie

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.

    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
