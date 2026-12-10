"""hello.py - first backend script.

Electron starts this script and reads what it prints.
Rule for every backend script: print exactly ONE JSON object, nothing else.
"""

import json
import platform
from datetime import datetime

result = {
    "status": "ok",
    "python_version": platform.python_version(),
    "time": datetime.now().strftime("%H:%M:%S"),
}

print(json.dumps(result))
