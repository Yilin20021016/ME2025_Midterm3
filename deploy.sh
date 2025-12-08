#!/bin/bash

test -d ME2025_Midterm3
if [ $? -eq 0 ]; then
    cd ME2025_Midterm3
    git pull
    source .venv/bin/activate
    pip install -r requirements.txt
    python3 app.py
else
    git clone https://github.com/Yilin20021016/ME2025_Midterm3.git
    cd ME2025_Midterm3
    python3 -m .venv venv
    source .venv/bin/activate
    pip install -r requirements.txt
    python3 app.py
fi