#!/bin/bash

for commit_id in `git rev-list HEAD`; do
    git show ${commit_id}
done
