import React from "react";
import ChannelRow from "./ChannelRow";
import VideoRow from "./VideoRow";
import "./SearchPage.css";
import TuneIcon from "@mui/icons-material/Tune";

function SearchPage() {
  return (
    <div className="searchPage">
      <div className="searchPage_filter">
        <h2>Filters</h2>
        <TuneIcon />
      </div>

      <ChannelRow
        image="https://yt3.googleusercontent.com/ytc/AIdro_kotL-OQVXsay2vKRujBvNWcY47UZUwC-axNozc8Mzdutk=s176-c-k-c0x00ffffff-no-rj-mo"
        channel="Clever Programmer"
        verified
        subscribers="2M"
        noOfVideos={382}
        description="You can find awesome programming lessons here! Also, expect programming tips and tricks that will take your coding skills to the..."
      />

      <VideoRow
        image="https://i.ytimg.com/vi/NT299zIk2JY/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDXG8PU64lxeXt60ajlfwSkQDGvIA"
        channel="Clever Programmer"
        timestamp="Streamed 5 years ago"
        title="🔴 Let's Build a YouTube Clone with REACT JS for Beginners"
        views="1.4M"
        description="In this FREE LIVE training, Qazi & Sonny will show you how to build a YouTube Clone with REACT JS 🚀."
        channelImage="https://yt3.googleusercontent.com/ytc/AIdro_kotL-OQVXsay2vKRujBvNWcY47UZUwC-axNozc8Mzdutk=s176-c-k-c0x00ffffff-no-rj-mo"
        verified
      />
    </div>
  );
}

export default SearchPage;
