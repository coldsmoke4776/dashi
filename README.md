# Dashi - Local AI Chess Tutor

Dashi is a small experimental project built to explore:
- React frontend development
- FastAPI backend development
- Local LLM usage via Ollama
- Stockfish integration
- Practical chess visualization and interaction

It provides a functional chess interface where the user can:
- Play moves on a real interactive board
- See full move history
- Track captured pieces
- Get Stockfish's suggested move
- Receive a natural-language explanation of the last move using a locally running LLM
- Reset the board and start over

Version 1.0 contains all core functionality. Future plans are optional enhancements only.

---

## Features

- Drag and drop chessboard with working rules
- Highlighting and arrows for suggested moves
- Local Stockfish engine analysis
- Local LLM-based move explanation
- Full SAN move list grouped by turn
- Tracking of pieces captured by each side
- Reset button to restore the initial position
- Fully offline and free to run

---


---

## Requirements

You will need the following installed:

1. Node.js and npm  
2. Python 3.10 or higher  
3. Stockfish (installed locally)  
4. Ollama (for running a small LLM model)

---

## Install Instructions (Backend)

Open a terminal and run:

cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

---

## Requirements

You will need the following installed:

1. Node.js and npm  
2. Python 3.10 or higher  
3. Stockfish (installed locally)  
4. Ollama (for running a small LLM model)

---

## Install Instructions (Backend)

Open a terminal and run:

---

## Requirements

You will need the following installed:

1. Node.js and npm  
2. Python 3.10 or higher  
3. Stockfish (installed locally)  
4. Ollama (for running a small LLM model)

---

## Install Instructions (Backend)

Open a terminal and run:

cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

This starts the backend at:
[http://127.0.0.1:8000](http://127.0.0.1:8000/)

---

## Install Instructions (Frontend)

Open a separate terminal:

cd dashi
npm install
npm run dev

The development server should start at something like:
[http://127.0.0.1:5173](http://127.0.0.1:5173)


---

## LLM Setup (Ollama)

Install Ollama from:

https://ollama.com/download

Then install a small model:

ollama pull qwen2.5:1.5b 

(this is what I used on my 2021 Macbook Pro M1 chip, it ran fine if a little slow)

You can test that it works:

echo "test" | ollama run qwen2.5:1.5b



---

## Backend API Endpoints

### 1. Best Move (Stockfish)

POST /api/analysis/best-move
{
"fen": "...",
"depth": 14
}


### 2. Explain Move (Local LLM)

POST /api/analysis/explain
{
"fen": "...",
"move_san": "...",
"from_": "g1",
"to": "f3",
"piece": "N",
"color": "white",
"captured": null
}


---

## Troubleshooting

- If Stockfish is not found, update the path inside `analysis.py`.
- If LLM responses are blank, test your model manually using the `echo` command above.
- If frontend API calls return 404, ensure the backend is running before the frontend.
- If arrows or move history do not appear, verify that the correct state variables are used.
- If ports conflict, modify Vite or Uvicorn port configuration.

---

## Project Purpose

Dashi was created as a hands-on exercise in:
- Full-stack development
- Local AI tooling
- Chess engine integration
- UI/UX experimentation

It is not intended for production use, but as an educational sandbox.  
Anyone is welcome to fork, modify, or experiment with it locally.

---

## License

This project is released under a simple permissive license.

You are free to:
- Run it
- Modify it
- Fork it
- Use it as inspiration

There are no restrictions beyond basic attribution in derivative works.

See the LICENSE file for details.


