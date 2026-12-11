import { useState } from "react";

const MAX_LIKES = 5;
function LikeButton(){
    const [likes, setLikes] = useState(0);
    const isMax = likes >= MAX_LIKES;

    return (
        <div>
            <button disabled={isMax} onClick={ () => { setLikes(likes + 1); console.log(likes); }}>
                {isMax ? "Max likes reached" : "Add a like" }
            </button>
            <span>Likes: {likes}</span>
        </div>
    );
}

export default LikeButton;