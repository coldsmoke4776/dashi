export default function CapturedPieces({ captures, materialScore }) {
    const pieceIcons = {
      p: "♟︎",
      n: "♞",
      b: "♝",
      r: "♜",
      q: "♛",
    };
  
    function renderRow(list) {
      if (!list || list.length === 0) return <span className="empty">—</span>;
      return list.map((p, i) => (
        <span
          key={i}
          style={{
            fontSize: "28px",
            marginRight: "6px",
          }}
        >
          {pieceIcons[p]}
        </span>
      ));
    }
  
    return (
      <div className="captured-container">
        <h3 className="neonYellow">Captured Pieces:</h3>
  
        <p className="material-score">
          Material Advantage:{" "}
          <strong
            style={{
              color:
                materialScore > 0
                  ? "#7CFC00"
                  : materialScore < 0
                  ? "#ff6961"
                  : "#fff",
            }}
          >
            {materialScore > 0
              ? `White +${materialScore}`
              : materialScore < 0
              ? `Black +${Math.abs(materialScore)}`
              : "Equal"}
          </strong>
        </p>
  
        <div className="capture-row">
          <strong>White:</strong> {renderRow(captures.white)}
        </div>
  
        <div className="capture-row">
          <strong>Black:</strong> {renderRow(captures.black)}
        </div>
      </div>
    );
  }
  