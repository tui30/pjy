import type { Cell, Player } from '@/hooks/useGomoku';

interface BoardProps {
  board: Cell[][];
  currentPlayer: Player;
  winner: Player | 'draw' | null;
  onPlaceStone: (row: number, col: number) => boolean;
  isWinningCell: (row: number, col: number) => boolean;
}

const BOARD_SIZE = 15;

export const Board = ({ board, winner, onPlaceStone, isWinningCell }: BoardProps) => {
  const handleClick = (row: number, col: number) => {
    onPlaceStone(row, col);
  };

  return (
    <div className="relative">
      {/* Wooden board background */}
      <div 
        className="rounded-lg shadow-2xl p-4 sm:p-6"
        style={{
          background: 'linear-gradient(135deg, #d4a574 0%, #c49a6c 50%, #b89060 100%)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        }}
      >
        {/* Grid container */}
        <div 
          className="relative"
          style={{
            width: 'fit-content',
          }}
        >
          {/* SVG Grid Lines */}
          <svg
            className="absolute top-0 left-0 pointer-events-none"
            width="100%"
            height="100%"
            viewBox={`0 0 ${BOARD_SIZE * 30 + 20} ${BOARD_SIZE * 30 + 20}`}
            preserveAspectRatio="xMidYMid meet"
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
            }}
          >
            {/* Horizontal lines */}
            {Array.from({ length: BOARD_SIZE }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 30}
                x2={(BOARD_SIZE - 1) * 30}
                y2={i * 30}
                stroke="#3d2914"
                strokeWidth="1"
              />
            ))}
            {/* Vertical lines */}
            {Array.from({ length: BOARD_SIZE }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 30}
                y1="0"
                x2={i * 30}
                y2={(BOARD_SIZE - 1) * 30}
                stroke="#3d2914"
                strokeWidth="1"
              />
            ))}
            {/* Star points (hoshi) */}
            {[
              [3, 3], [3, 7], [3, 11],
              [7, 3], [7, 7], [7, 11],
              [11, 3], [11, 7], [11, 11],
            ].map(([r, c]) => (
              <circle
                key={`star-${r}-${c}`}
                cx={c * 30}
                cy={r * 30}
                r="3"
                fill="#3d2914"
              />
            ))}
          </svg>

          {/* Interactive grid */}
          <div 
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${BOARD_SIZE}, 30px)`,
              gridTemplateRows: `repeat(${BOARD_SIZE}, 30px)`,
              gap: '0',
              padding: '10px',
            }}
          >
            {board.map((row, rowIndex) =>
              row.map((cell, colIndex) => (
                <button
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => handleClick(rowIndex, colIndex)}
                  disabled={!!winner || !!cell}
                  className={`
                    relative w-[30px] h-[30px] 
                    flex items-center justify-center
                    transition-all duration-150
                    ${!winner && !cell ? 'hover:bg-black/5 cursor-pointer' : 'cursor-default'}
                    ${isWinningCell(rowIndex, colIndex) ? 'animate-pulse' : ''}
                  `}
                  aria-label={`Cell ${rowIndex + 1}, ${colIndex + 1}`}
                >
                  {cell && (
                    <div
                      className={`
                        w-[24px] h-[24px] rounded-full
                        transition-all duration-200 transform scale-0 animate-popIn
                        ${cell === 'black' 
                          ? 'bg-gradient-to-br from-gray-700 via-gray-900 to-black shadow-lg' 
                          : 'bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 shadow-lg'
                        }
                        ${isWinningCell(rowIndex, colIndex) ? 'ring-2 ring-yellow-400 ring-offset-1' : ''}
                      `}
                      style={{
                        boxShadow: cell === 'black'
                          ? '2px 2px 4px rgba(0,0,0,0.5), inset -1px -1px 2px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.1)'
                          : '2px 2px 4px rgba(0,0,0,0.3), inset -1px -1px 2px rgba(0,0,0,0.1), inset 1px 1px 2px rgba(255,255,255,0.8)',
                      }}
                    />
                  )}
                  {/* Last move indicator */}
                  {cell && !winner && (
                    <div 
                      className={`
                        absolute w-[6px] h-[6px] rounded-full
                        ${cell === 'black' ? 'bg-gray-500' : 'bg-gray-400'}
                      `}
                      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                    />
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
