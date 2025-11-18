import { useState } from "react";
import Button from "./Button";
import Canvas from "./Canvas";

const PlayGround = ()=>{
    const [points, setPoints] = useState([]);
    const [redoStack, setRedoStack] = useState([])

    const addPoint = (e)=>{
        const newPoint = {
            x: e.clientX,
            y: e.clientY,
        }
        setPoints([...points, newPoint])
        setRedoStack([])
    }

    const UndoPoints = ()=>{
        const lastPoint = points[points.length-1]
        setRedoStack([...redoStack, lastPoint])
        setPoints([...points.slice(0,points.length-1)])
    
    }
    const RedoPoints = ()=>{
        const lastUndoPoint = redoStack[redoStack.length-1]
        setPoints([...points, lastUndoPoint])
        setRedoStack([...redoStack.slice(0,redoStack.length-1)])
    }
    return (
      <>
        <h1>Undo & Redo</h1>
        <div className="btn-group">
          <Button onclick={UndoPoints} disabled={points.length===0}>Undo</Button>
          <Button onclick={RedoPoints} disabled={redoStack.length===0}>Redo</Button>
        </div>
        <div className="playground-canvas">
          <Canvas points={points} addpoint={addPoint} />
        </div>
      </>
    );
}

export default PlayGround;