#!/bin/sh
# The Houseplant's Complaint, One Line — make.fun entry.
# Writes exactly one line — the thirsty houseplant's text to its owner —
# to /output/entry.txt. No network, no secrets, no environment access.
# Deterministic: same bytes on every run.
set -eu

mkdir -p /output

printf '%s' "I've stopped dropping leaves as a cry for help. Now I'm dropping them as evidence." > /output/entry.txt
