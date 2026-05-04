Tic Games 🎮
A web-based Tic-Tac-Toe game built with plain HTML, CSS, and JavaScript — no frameworks, no dependencies.
It started as a simple idea: just wanted a clean Tic-Tac-Toe to play in the browser. But then I added Ultimate mode and things got a lot more interesting.

What's in it?
Two game modes:

Classic Tic Tac Toe — the 3×3 grid you already know
Ultimate Tic Tac Toe — a much harder version with 9 small boards inside one big one

You can play:

Against a friend (Player vs Player)
Against a bot (when no one's around )


How to play
Classic
Standard rules — 3×3 grid, X goes first, first to get three in a row wins. Fill the whole board with no winner and it's a tie.
Ultimate Tic Tac Toe
This is the fun part. There are 9 small boards arranged in a big grid. When you play in a cell, you send your opponent to the matching small board for their next move. Win three small boards in a row and you win the whole game. If the target board is already won or full, your opponent can play anywhere.

How the bot works
Nothing fancy — just a straightforward strategy that actually plays well:

If it can win right now — it does
If you're about to win — it blocks you
Otherwise — it picks a random valid move

Same logic applies in both Classic and Ultimate modes.

Design
Went with a dark gaming theme — deep navy background with mint green, coral, and gold accents. Easy on the eyes even after a long session.
Main colors:

#00d4aa — mint green for primary elements
#1a1a2e — dark navy background
#ff6b6b — coral for accents
#ffd43b — golden yellow for highlights


Tech used
Just HTML5, CSS3, and vanilla JavaScript. Everything is built from scratch.

Running it
1. Download or clone the project
2. Open index.html in any modern browser
3. Pick your game mode and opponent
4. Hit the (?) button if you want to read the rules
5. Play 

Notes

Works on all modern browsers
Fully responsive — desktop, tablet, and mobile
No internet needed
Nothing to install
