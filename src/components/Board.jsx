import { boardData } from '../utils/dummyData';
import List from './List'; // Don't forget to import the List component
import React from 'react';

const Board = () => {
    return (
        // It's better to use a div container for styling the board layout
        <div className="board-canvas">
            <h1>{boardData.name}</h1>
            {/* Render each list in the board */}   
            {boardData.lists.map((list) => (
                    <List key={list.id} list={list} />
            ))}
        </div>
    );
};

export default Board;