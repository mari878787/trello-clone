import React from "react";

function Card({ card }) {
    return (
        <>
        <div className={`${card.id}`}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <ul className="tags">
            {card.tags.length === 0 ? <li className="tag-empty">No Tags</li> : card.tags.map((tag, index) => (
                <li key={index} className={`tag${index}`}>   
                    #{tag}
                </li>
            ))}
            </ul>
            <div className="members">
                {card.members.length === 0 ? <span className="member-empty">No Members</span> : card.members.map((member, index) => (
                    <span key={index} className={`member${index}`}>
                        {member}
                    </span>
                ))}
            </div>
        </div>
        </>
    );
}

export default Card;