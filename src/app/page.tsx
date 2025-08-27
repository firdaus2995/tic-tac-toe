/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Trophy, RotateCcw, RefreshCw, Users, Target } from "lucide-react";

type Player = "X" | "O" | null;
type GameResult = "X" | "O" | "Draw";

interface WinnerInfo {
  winner: Player | "Draw";
  line: number[];
}

interface Scores {
  X: number;
  O: number;
  draws: number;
}

const Home: React.FC = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [winner, setWinner] = useState<WinnerInfo | null>(null);
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0, draws: 0 });
  const [gameHistory, setGameHistory] = useState<GameResult[]>([]);

  const winningCombinations: number[][] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (squares: Player[]): WinnerInfo | null => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return { winner: squares[a], line: combination };
      }
    }
    return null;
  };

  const handleClick = (index: number): void => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = (): void => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const resetAll = (): void => {
    resetGame();
    setScores({ X: 0, O: 0, draws: 0 });
    setGameHistory([]);
  };

  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      setWinner(result);
      if (result.winner !== "Draw") {
        setScores((prev) => ({
          ...prev,
          [result.winner as "X" | "O"]: prev[result.winner as "X" | "O"] + 1,
        }));
        setGameHistory((prev) => [...prev, result.winner as GameResult]);
      }
    } else if (board.every((square) => square !== null)) {
      const drawResult: WinnerInfo = { winner: "Draw", line: [] };
      setWinner(drawResult);
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      setGameHistory((prev) => [...prev, "Draw"]);
    }
  }, [board]);

  const getSquareVariant = (
    index: number
  ):
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | null
    | undefined => {
    if (winner && winner.line.includes(index)) {
      return "default";
    }
    return "outline";
  };

  const getSquareClass = (index: number): string => {
    let baseClass =
      "w-20 h-20 text-4xl font-bold transition-all duration-200 hover:scale-105 ";

    if (winner && winner.line.includes(index)) {
      baseClass += "bg-green-100 border-green-500 text-green-700 animate-pulse";
    } else if (board[index]) {
      baseClass +=
        board[index] === "X"
          ? "text-blue-600 border-blue-200 bg-blue-50"
          : "text-red-500 border-red-200 bg-red-50";
    }

    return baseClass;
  };

  const currentPlayer: Player = isXNext ? "X" : "O";
  const gameStatus: string = winner
    ? winner.winner === "Draw"
      ? "It's a Draw!"
      : `Player ${winner.winner} Wins!`
    : `Player ${currentPlayer}'s Turn`;

  const getStatusBadgeVariant = ():
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | null
    | undefined => {
    if (winner) {
      return winner.winner === "Draw" ? "secondary" : "default";
    }
    return isXNext ? "default" : "destructive";
  };

  const getBadgeVariantForResult = (
    result: GameResult
  ): "default" | "destructive" | "outline" | "secondary" | null | undefined => {
    if (result === "Draw") return "secondary";
    if (result === "X") return "default";
    return "destructive";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Target className="w-10 h-10 text-blue-600" />
            <h1 className="text-5xl font-bold text-slate-800">Tic-Tac-Toe</h1>
            <Target className="w-10 h-10 text-red-500" />
          </div>
          <p className="text-slate-600 text-lg">
            Challenge your friends in this classic game!
          </p>
        </div>

        <div className="flex flex-col xl:flex-row gap-8 items-start justify-center">
          <Card className="w-full max-w-md mx-auto shadow-2xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="flex items-center justify-center gap-2">
                <Users className="w-5 h-5" />
                Game Board
              </CardTitle>
              <CardDescription>
                Click on any empty square to make your move
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-lg">
                {board.map((square, index) => (
                  <Button
                    key={index}
                    variant={getSquareVariant(index)}
                    className={getSquareClass(index)}
                    onClick={() => handleClick(index)}
                    disabled={Boolean(board[index]) || Boolean(winner)}
                  >
                    {square}
                  </Button>
                ))}
              </div>

              <div className="flex gap-3 justify-center">
                <Button
                  onClick={resetGame}
                  variant="secondary"
                  className="flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  New Game
                </Button>
                <Button
                  onClick={resetAll}
                  variant="destructive"
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reset All
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 w-full max-w-sm mx-auto">
            <Card className="shadow-xl">
              <CardHeader className="text-center pb-4">
                <CardTitle className="flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Game Status
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <Badge
                  variant={getStatusBadgeVariant()}
                  className="text-lg px-4 py-2"
                >
                  {gameStatus}
                </Badge>
                {!winner && (
                  <div className="flex items-center justify-center gap-2 text-slate-600">
                    <span>Current player:</span>
                    <Badge
                      variant={isXNext ? "default" : "destructive"}
                      className="text-2xl px-3 py-1"
                    >
                      {currentPlayer}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Score Board
                </CardTitle>
                <CardDescription>Track wins and draws</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2">
                      <Badge variant="default">Player X</Badge>
                    </div>
                    <Badge variant="secondary" className="text-xl px-3 py-1">
                      {scores.X}
                    </Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Draws</Badge>
                    </div>
                    <Badge variant="secondary" className="text-xl px-3 py-1">
                      {scores.draws}
                    </Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive">Player O</Badge>
                    </div>
                    <Badge variant="secondary" className="text-xl px-3 py-1">
                      {scores.O}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {gameHistory.length > 0 && (
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-lg">Game History</CardTitle>
                  <CardDescription>Recent game results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {gameHistory
                      .slice(-6)
                      .reverse()
                      .map((result, index) => (
                        <div key={`game-${gameHistory.length - index}`}>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-sm text-slate-600">
                              Game {gameHistory.length - index}
                            </span>
                            <Badge
                              variant={getBadgeVariantForResult(result)}
                              className="text-xs"
                            >
                              {result === "Draw" ? "Draw" : `${result} Won`}
                            </Badge>
                          </div>
                          {index < Math.min(5, gameHistory.length - 1) && (
                            <Separator />
                          )}
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="text-center mt-12 text-slate-500">
          <Separator className="mb-4" />
          <p className="text-sm">
            Built with React, Tailwind CSS, and shadcn/ui
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
