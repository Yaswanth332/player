# 🎵 Music Player Web Application  

A full-stack **Music Player App** built with **React (frontend)**, **Django (backend)**, and **Bootstrap (UI styling)**.  
The application allows users to **upload, organize, and play songs**, manage playlists, and enjoy a modern responsive interface.  

---

## 🚀 Features  

### ✅ Core Features (MVP)  
- **User Authentication & Profiles**  
  - Register/Login with JWT/Django Auth  
  - Profile management (username, avatar, preferences)  

- **Music Library Management**  
  - Upload songs (MP3/WAV)  
  - Extract metadata (title, artist, album, duration, genre)  
  - Organize and search songs  

- **Music Player**  
  - Play, Pause, Stop, Next, Previous  
  - Seek bar with progress  
  - Volume control (mute/unmute)  
  - Shuffle & Repeat modes  
  - Display metadata + album art  

- **Playlists & Queue**  
  - Create, update, delete playlists  
  - Add/remove songs to playlists  
  - Manage queue (Play Now, Play Next, Add to Queue)  

- **UI/UX Enhancements**  
  - Responsive (desktop + mobile)  
  - Dark/Light mode toggle  
  - Mini-player widget  
  - Notifications for playback actions  

---

### ⭐ Advanced Features (Future Scope)  
- Lyrics integration (via API)  
- Favorites / Like system  
- Recently Played & History tracking  
- AI-based Recommendations  
- Offline mode (PWA support)  
- Social features (share playlists, follow users)  
- Admin Dashboard (manage songs/users)  
- Waveform visualizations  

---

## 🏗️ System Architecture  

- **Frontend (React + Bootstrap):**  
  - UI rendering, music playback (HTML5 Audio API), API requests  

- **Backend (Django + DRF):**  
  - REST APIs for songs, playlists, users  
  - Authentication (JWT/Session)  
  - Media file handling  

- **Database (PostgreSQL/MySQL):**  
  - Store user data, playlists, song metadata, favorites  

- **File Storage:**  
  - Uploaded songs in `/media/` (or AWS S3 for production)  

---

## 🗄️ Database Schema  

### User  
| Field      | Type           | Description            |  
|------------|---------------|------------------------|  
| id         | Integer (PK)  | Unique user ID         |  
| username   | String        | User’s name            |  
| email      | String        | User’s email           |  
| password   | Hashed String | Secure password        |  
| avatar     | Image         | Profile picture        |  

### Song  
| Field       | Type        | Description             |  
|-------------|------------|-------------------------|  
| id          | Integer (PK) | Unique song ID         |  
| title       | String      | Song title             |  
| artist      | String      | Artist name            |  
| album       | String      | Album name             |  
| genre       | String      | Song genre             |  
| duration    | Time        | Song duration          |  
| file        | File        | Uploaded audio file    |  
| uploaded_by | FK(User)    | User who uploaded      |  

### Playlist  
| Field       | Type        | Description             |  
|-------------|------------|-------------------------|  
| id          | Integer (PK) | Playlist ID            |  
| name        | String      | Playlist name          |  
| created_by  | FK(User)    | Owner of playlist      |  
| songs       | M2M(Song)   | Songs in playlist      |  

### Favorites  
| Field  | Type      | Description          |  
|--------|----------|----------------------|  
| id     | Integer  | Favorite entry ID    |  
| user   | FK(User) | User who liked       |  
| song   | FK(Song) | Liked song           |  

---

## 🛠️ Tech Stack  

- **Frontend:** React.js, Bootstrap, Axios  
- **Backend:** Django, Django REST Framework  
- **Database:** MySQL / PostgreSQL  
- **Auth:** JWT / Django Auth  
- **Storage:** Local Media / AWS S3  

---

## 📌 Non-Functional Requirements  
- Performance: Support 100+ concurrent users  
- Security: Hashed passwords, JWT tokens, CSRF protection  
- Scalability: Modular & extensible architecture  
- Usability: Responsive design, intuitive interface  

---

## 🔮 Future Enhancements  
- AI-powered recommendations  
- Spotify/YouTube integration  
- Real-time collaborative playlists  
- PWA for offline mode  

---

## 📦 Installation & Setup  

### Backend (Django)  
```bash
# Clone repo
git clone https://github.com/your-username/music-player-app.git
cd music-player-app/backend

# Create virtual environment
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
