import React from "react";
import "./VideoRow.css";
import Avatar from "@mui/material/Avatar";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import MoreVertIcon from "@mui/icons-material/MoreVert";

function VideoRow({
  image,
  channel,
  timestamp,
  title,
  channelImage,
  verified,
  views,
  description,
}) {
  return (
    <div className="videoRow">
      <img src={image} alt="" />
      <div className="videoRow_text">
        <h3>
          {title} <MoreVertIcon />
        </h3>
        <p>
          {views} • {timestamp}
        </p>
        <div className="videoRow_info">
          <Avatar
            className="videoRow_avatar"
            alt={channel}
            src={channelImage}
          />
          <p>
            {channel} {verified && <CheckCircleIcon fontSize="x-small" />}
          </p>
        </div>
        <div className="videoRow_desc">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default VideoRow;
