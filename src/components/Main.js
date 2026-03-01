import React, { useState } from 'react'

function Main() {
  const [openReplies, setOpenReplies] = useState({});

  const toggleReplies = (id) => {
    setOpenReplies((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const comments = [
    {
      id: 1,
      username: "@crunchyroll",
      verified: true,
      date: "il y a 5 mois",
      text: "Watch ONE PIECE here! ",
      link: { url: "https://got.cr/cc-opehi", label: "got.cr/cc-opehi" },
      likes: 77,
      replies: 4,
      pinned: true,
      avatar: "channels4_profile.jpg",  
    },
    {
      id: 2,
      username: "@DroidKaju310Productions",
      verified: false,
      date: "il y a 5 mois (modifié)",
      text: "Saturn annoyed having to deal with Nika's antics once again:\n\nIM GETTING TOO OLD FOR THIS.",
      likes: 989,
      replies: 11,
      pinned: false,
      avatar: "unnamed.jpg", 
    },
    {
      id: 3,
      username: "@DroidKaju310Productions",
      verified: false,
      date: "il y a 5 mois (modifié)",
      text: "Reminder:\n\nSaturn did this to himself after he and the other Elders ordered that CP0 agent to interfere with Luffy and Kaido's fight",
      likes: 958,
      replies: 12,
      pinned: false,
      avatar: "unnamed.jpg", 
    },
    {
      id: 4,
      username: "@leslieloud17",
      verified: false,
      date: "il y a 5 mois",
      text: "Luffy's ragebaiting Saturn is gold 😄",
      likes: 494,
      replies: 11,
      pinned: false,
      avatar: "channels4_profile (1).jpg",
    },
    {
      id: 5,
      username: "@apacalypsagon3758",
      verified: false,
      date: "il y a 5 mois",
      text: "Luffy: calling us insects but your the one who looks like a giant spider-\n\nSaturn: SPIDER'S AREN'T INSECTS!!!!",
      likes: 611,
      replies: 7,
      pinned: false,
      avatar: "unnamed (1).jpg",  
    },
    {
      id: 6,
      username: "@therealhimguruma",
      verified: false,
      date: "il y a 5 mois",
      text: "Holy literal god level ragebait",
      likes: 48,
      pinned: false,
      avatar: "channels4_profile (2).jpg",  
    },
  ];

  return (
    <div className="video_container">

      {/* VIDEO PLAYER */}
      <div className="video_player">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/apoK6PcaGCE?si=cZexBOUzAGAyLUg9"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      {/* TITRE */}
      <h1 className="video_title">Gear 5 Luffy Taunts St. Saturn | ONE PIECE</h1>

      {/* INFO */}
      <div className="video_info">
        <div className="channel_left">
          <img className="channel_avatar" src="channels4_profile.jpg" alt="Crunchyroll" />
          <div className="channel_info">
            <span className="channel_name">
              Crunchyroll
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </span>
            <span className="channel_subs">8,39 M d'abonnés</span>
          </div>
          <button className="btn_subscribe">S'abonner</button>
        </div>

        <div className="video_actions">
          <div className="like_group">
            <button className="like_btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
              </svg>
              6,2 k
            </button>
            <button className="dislike_btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
              </svg>
            </button>
          </div>

          <button className="action_btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
            </svg>
            Partager
          </button>

          <button className="action_btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z" />
            </svg>
            Télécharger
          </button>

          <button className="action_btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
            </svg>
            Enregistrer
          </button>

          <button className="action_btn_icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* COMMENTAIRES */}
      <div className="comments_section">

        {/* DESCRIPTION */}
        <div className="description_box">
          <div className="desc_meta">
            491 k vues &nbsp; il y a 5 mois &nbsp;
            <span className="desc_tags">
              <a href="#">#ONE</a>
              <a href="#">#EggheadIsland</a>
              <a href="#">#Crunchyroll</a>
            </span>
          </div>
          <div>
            Episode 1141: And he took the bait! Watch ONE PIECE on Crunchyroll!{" "}
            <a className="desc_link" href="https://got.cr/cc-opehi">https://got.cr/cc-opehi</a>
          </div>
          <div style={{ marginTop: "8px" }}>
            Monkey D. Luffy refuses to let anyone or anything stand in the way of his quest to become the king of all pirates. With a{" "}
            <span className="desc_more">...afficher plus</span>
          </div>
        </div>

        {/* HEADER */}
        <div className="comments_header" style={{ marginTop: "24px" }}>
          <span className="comments_count">278 commentaires</span>
          <button className="comments_sort">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h6v-2H3v2zm0-5h12v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
            Trier par
          </button>
        </div>

       
        <div className="add_comment">
          <div className="user_avatar">K</div>
          <input type="text" placeholder="Ajoutez un commentaire..." />
        </div>

        
        {comments.map((c) => (
          <div className="comment_item" key={c.id}>

            
            <img
              className="comment_avatar"
              src={c.avatar}
              alt={c.username}
            />

            <div className="comment_body">

              {c.pinned && (
                <div className="comment_pinned">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5v6h2v-6h5v-2l-2-2z" />
                  </svg>
                  Épinglé par @crunchyroll
                </div>
              )}

              <div className="comment_header">
                {c.pinned ? (
                  <span className="comment_username pinned_user">
                    {c.username}
                    {c.verified && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    )}
                  </span>
                ) : (
                  <span className="comment_username">{c.username}</span>
                )}
                <span className="comment_date">{c.date}</span>
              </div>

              <div className="comment_text">
                {c.text.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    {c.link && line.includes("Watch ONE PIECE here!") && (
                      <a className="desc_link" href={c.link.url}> {c.link.label}</a>
                    )}
                    <br />
                  </span>
                ))}
              </div>

              <div className="comment_translate">Traduire en français</div>

              <div className="comment_actions">
                <button className="comment_like_btn">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                  </svg>
                  {c.likes}
                </button>
                <button className="comment_dislike_btn">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
                  </svg>
                </button>
                <button className="comment_reply_btn">Répondre</button>
              </div>

              {c.replies > 0 && (
                <button className="replies_toggle" onClick={() => toggleReplies(c.id)}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d={openReplies[c.id] ? "M7 14l5-5 5 5z" : "M7 10l5 5 5-5z"} />
                  </svg>
                  {c.replies} réponses
                </button>
              )}

            </div>

            <button className="comment_more_btn">⋮</button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Main;