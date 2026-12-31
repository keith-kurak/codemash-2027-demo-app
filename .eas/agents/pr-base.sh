#!/usr/bin/env bash
# Prints the base branch of a pull request. A comment event has only the PR
# number, and this repository has two long-lived branches (main and expo-ui), so
# the default branch is not always the correct base.
# Order: BASE_REF from the event, the public GitHub API, the default branch.
set -uo pipefail

if [ -z "${BASE_REF:-}" ] && [ -n "${PR_NUMBER:-}" ]; then
  case "${GITHUB_REPOSITORY:-}" in
    */*) ;;
    *) GITHUB_REPOSITORY="${GITHUB_REPOSITORY_OWNER:-}/${GITHUB_REPOSITORY:-}" ;;
  esac
  BASE_REF=$(curl -fsS --retry 2 "https://api.github.com/repos/$GITHUB_REPOSITORY/pulls/$PR_NUMBER" |
    node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).base.ref') || BASE_REF=
fi
if [ -z "${BASE_REF:-}" ]; then
  echo "Could not read the base branch of the PR. Using the default branch." >&2
  BASE_REF=$(git ls-remote --symref origin HEAD | sed -nE 's#^ref: refs/heads/(.*)[[:space:]]+HEAD$#\1#p')
fi
printf '%s\n' "$BASE_REF"
