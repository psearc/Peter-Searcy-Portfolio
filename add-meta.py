#!/usr/bin/env python3
"""Compatibility entry point. Metadata is maintained by the V2 source builder."""
import runpy
from pathlib import Path
runpy.run_path(str(Path(__file__).resolve().parent/'scripts/build.py'),run_name='__main__')
