import { Board } from '@/components/Board';
import { useGomoku } from '@/hooks/useGomoku';
import { RotateCcw, Circle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

function App() {
  const { board, currentPlayer, winner, placeStone, resetGame, isWinningCell } = useGomoku();

  const getStatusMessage = () => {
    if (winner === 'draw') {
      return '平局！';
    }
    if (winner) {
      return winner === 'black' ? '黑方获胜！' : '白方获胜！';
    }
    return currentPlayer === 'black' ? '黑方回合' : '白方回合';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex flex-col items-center justify-center p-4">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Main container */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2 tracking-tight">
            <span className="bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
              五子棋
            </span>
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">Gomoku - 五子连珠</p>
        </div>

        {/* Game status card */}
        <div 
          className={`
            px-6 py-3 rounded-xl shadow-lg backdrop-blur-sm
            transition-all duration-300
            ${winner === 'black' ? 'bg-gradient-to-r from-gray-800 to-gray-900 text-white' : ''}
            ${winner === 'white' ? 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800' : ''}
            ${winner === 'draw' ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800' : ''}
            ${!winner ? 'bg-white/80 text-gray-800' : ''}
          `}
        >
          <div className="flex items-center gap-3">
            {!winner && (
              <div 
                className={`
                  w-5 h-5 rounded-full border-2
                  ${currentPlayer === 'black' 
                    ? 'bg-gradient-to-br from-gray-700 to-black border-gray-600' 
                    : 'bg-gradient-to-br from-gray-100 to-gray-300 border-gray-400'
                  }
                `}
              />
            )}
            {winner === 'black' && <User className="w-5 h-5" />}
            {winner === 'white' && <Circle className="w-5 h-5" />}
            {winner === 'draw' && <span className="text-xl">🤝</span>}
            <span className="text-lg font-semibold">{getStatusMessage()}</span>
          </div>
        </div>

        {/* Game board */}
        <div className="scale-90 sm:scale-100 origin-center">
          <Board
            board={board}
            currentPlayer={currentPlayer}
            winner={winner}
            onPlaceStone={placeStone}
            isWinningCell={isWinningCell}
          />
        </div>

        {/* Control buttons */}
        <div className="flex gap-4">
          <Button
            onClick={resetGame}
            variant="default"
            size="lg"
            className="
              bg-gradient-to-r from-amber-600 to-orange-600 
              hover:from-amber-700 hover:to-orange-700
              text-white font-semibold px-8 py-6 rounded-xl
              shadow-lg hover:shadow-xl transition-all duration-200
              flex items-center gap-2
            "
          >
            <RotateCcw className="w-5 h-5" />
            重新开始
          </Button>
        </div>

        {/* Instructions */}
        <div className="text-center text-gray-500 text-sm max-w-md">
          <p>黑白双方轮流落子，先在横、竖或斜方向上连成五子者获胜。</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-4 text-center text-gray-400 text-xs">
        <p>五子棋游戏 · Gomoku Game</p>
      </footer>
    </div>
  );
}

export default App;
