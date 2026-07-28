# BinBuddy Setup
Model files and dataset images are not provided by this repo.
## Requirements
- Python 3.11
- Docker
- Docker Desktop
    - ngrok Extension
## Full Setup Instructions
1. Clone repository
2. Create a directory called `raw_dataset` in `/training`
3. Download datasets (e.g., TrashNet) and place images into the corresponding category subfolders within `/training` (e.g., `/training/paper`)
    - paper
    - cardboard
    - glass
    - plastic
    - metal
    - landfill
4. Install Python training requirements (`cd` into `/training`)
    1. Create virtual environment in `/training`
        - `py -3.11 -m venv .venv`
    2. Activate training virtual environment
        - `.venv/Scripts/activate`
    3. Install training requirements
        - `pip install -r "requirements.txt"`
5. Run `process_raw_dataset.py` to generate `/master_dataset`
    - `py process_raw_dataset.py`
6. Run `train_model.py` to generate model file `bunbuddy_model_best.pth` and `binbuddy_classes.json`
7. Copy `binbuddy_model_best.pth` and `binbuddy_classes.json` to `/backend`
8. Build frontend files (`cd` into `/frontend`)
    1. Install dependencies 
        - `npm install`
    2. Build frontend
        - `npm run build`
9. Deploy Docker container (`cd` into project root)
    1. Run `docker build -f deploy/Dockerfile -t binbuddy-app .`
    2. Stop existing instances of BinBuddy
    3. Run container
        - `docker run -d -p:8000:8000 --name binbuddy-container binbuddy-app`
10. In Docker Desktop, complete ngrok account configuration for extension compatability
11. In the ngrok extension pane, enable ngrok for the created container (`binbuddy-container`) on port `8000` 