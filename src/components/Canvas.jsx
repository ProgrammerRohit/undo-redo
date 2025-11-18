import Circle from "./Circle";

const Canvas = ({points, addpoint})=>{
    return(
        <>
            <div className="canvas" onClick={addpoint}>
                {points.map((value, item)=>(
                    <Circle point={value}/>
                ))}
            </div>
        </>
    )
}

export default Canvas;