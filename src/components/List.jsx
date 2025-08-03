import Card from './Card';
import React from 'react';

function List({ id, list }) {
    return (
        <>
            <h2>{list.title}</h2>

            <div>
                {list.cards.map((card) => (
                        <Card key={card.id} card={card}/>
                ))}
            </div>

        </>
    ) 
}

export default List;