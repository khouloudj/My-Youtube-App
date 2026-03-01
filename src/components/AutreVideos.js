import React from 'react'

function AutreVideos() {
  const videos = [
    {
      id: 1,
      title: "Gear 5 Luffy Attacks St. Saturn of the Five Elders |...",
      channel: "Crunchyroll",
      verified: true,
      views: "537 k vues",
      date: "il y a 5 mois",
      duration: "1:26",
      thumbnail: "https://i.ytimg.com/vi/MK2DHUoD8pE/hqdefault.jpg",
    },
    {
      id: 2,
      title: "ONE PIECE | The most INSANE Moments in ...",
      channel: "Anime Freaks",
      verified: false,
      views: "182 k vues",
      date: "il y a 2 semaines",
      duration: "9:13",
      thumbnail: "https://i.ytimg.com/vi/SIh0cs4H_gQ/hqdefault.jpg",
    },
    {
      id: 3,
      title: "Luffy's Back to Full Power | ONE PIECE",
      channel: "Crunchyroll",
      verified: true,
      views: "869 k vues",
      date: "il y a 5 mois",
      duration: "1:43",
      thumbnail: "https://i.ytimg.com/vi/txgmAnKdcyo/hqdefault.jpg",
    },
    {
      id: 4,
      title: "Saint saturn's death II One piece Ep 1155 II St Saturn",
      channel: "Tabichala",
      verified: false,
      views: "421 k vues",
      date: "il y a 1 mois",
      duration: "2:10",
      thumbnail: "https://i.ytimg.com/vi/yu_NNbZHlEI/hqdefault.jpg",
    },
    {
      id: 5,
      title: "Garp Uses Galaxy Impact And Saves Koby | One ...",
      channel: "JohnnyIce",
      verified: false,
      views: "7,1 M de vues",
      date: "il y a 1 an",
      duration: null,
      thumbnail: "https://i.ytimg.com/vi/uxJysqC4KvQ/hqdefault.jpg", 
    },
    {
      id: 6,
      title: "Luffy and Rob Lucci Zoro and Kaku Tag Team Vs ...",
      channel: "SinfulRoyal",
      verified: false,
      views: "740 k vues",
      date: "il y a 1 an",
      duration: "1:33",
      thumbnail: "https://i.ytimg.com/vi/2rb0b44C4lk/hqdefault.jpg", 
    },
    {
      id: 7,
      title: "One Piece Is VERY FUNNY",
      channel: "Moji",
      verified: false,
      views: "326 k vues",
      date: "il y a 2 mois",
      duration: "5:18",
      thumbnail: "https://i.ytimg.com/vi/KVOnPjOWYfY/hqdefault.jpg",
    },
    {
      id: 8,
      title: "Sabo Encounters Imu | One Piece",
      channel: "Crunchyroll",
      verified: true,
      views: "4,6 M de vues",
      date: "il y a 1 an",
      duration: "1:39",
      thumbnail: "https://i.ytimg.com/vi/qQIsvIOQS8U/hqdefault.jpg",
    },
    {
      id: 9,
      title: "ZORO & SANJI VS KING & QUEEN | ONE PIECE",
      channel: "TotallyNotQFQNR",
      verified: false,
      views: "1,3 M de vues",
      date: "il y a 3 ans",
      duration: "2:43",
      thumbnail: "https://i.ytimg.com/vi/8IfGTBNSCJk/hqdefault.jpg", 
    },
    {
      id: 10,
      title: "One Piece「AMV」- Gear 5 Luffy vs Kizaru | OVERKILL",
      channel: "HeilAMV",
      verified: false,
      views: "1,1 M de vues",
      date: "il y a 9 mois",
      duration: "♪ 4:29",
      thumbnail: "https://i.ytimg.com/vi/Uc9-lV3bJTo/hqdefault.jpg", 
    },
  ];

  return (
    <div className="sidebar">

      {/* FILTRES */}
      <div className="filters">
        <button className="filter_btn active">Tout</button>
        <button className="filter_btn">Source : Crunchyroll</button>
        <button className="filter_btn">One Piece</button>
        <button className="filter_btn">Vidéos similaires</button>
        <button className="filter_arrow">›</button>
      </div>

      {/* LISTE DES VIDÉOS */}
      {videos.map((video) => (
        <div className="video_card" key={video.id}>

          {/* THUMBNAIL */}
          <div className="thumbnail_wrapper">
            <img src={video.thumbnail} alt={video.title} />
            {video.duration && (  
              <span className="duration">{video.duration}</span>
            )}
          </div>

          {/* INFO */}
          <div className="video_card_info">
            <span className="video_card_title">{video.title}</span>
            <span className="video_card_channel">
              {video.channel}
              {video.verified && (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              )}
            </span>
            <span className="video_card_meta">
              {video.views} • {video.date}
            </span>
          </div>

          {/* TROIS POINTS */}
          <button className="video_card_more">⋮</button>

        </div>
      ))}

    </div>
  );
}

export default AutreVideos;